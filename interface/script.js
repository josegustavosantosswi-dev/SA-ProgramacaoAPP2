// @ts-nocheck
import { db } from './firebase.js';
import { collection, getDocs, setDoc, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let orcamentos = JSON.parse(localStorage.getItem('funilaria_jose') || '[]');
let editandoId = null;
let fotoTemp = '';
const precos = { 'Pintura': 2500, 'Funilaria': 800, 'Polimento': 350, 'Martelinho de ouro': 450 };
const detalhesPorServico = { 'Pintura': ['Pintura completa','Pintura parcial','Pintura de para-choque','Pintura de capô'], 'Funilaria': ['Para-choque','Porta','Capô','Lateral','Teto'], 'Polimento': ['Polimento completo','Polimento de farol','Vitrificação'], 'Martelinho de ouro': ['Porta','Capô','Teto','Para-lama'] };

function mostrarTela(tela) {
  document.getElementById('tela-lista').classList.toggle('hidden', tela !== 'lista');
  document.getElementById('tela-cadastro').classList.toggle('hidden', tela !== 'cadastro');
  if (tela === 'lista') renderizar();
  if (tela === 'cadastro' && editandoId === null) document.getElementById('titulo-cadastro').textContent = 'Cadastro de serviço';
}

function atualizarDetalhes() {
  const servico = document.getElementById('servico').value;
  const detalhe = document.getElementById('detalhe');
  const infoPreco = document.getElementById('info-preco');
  detalhe.innerHTML = '<option value="">Escolha...</option>';
  if (detalhesPorServico[servico]) detalhesPorServico[servico].forEach(d => { detalhe.innerHTML += '<option value="' + d + '">' + d + '</option>'; });
  if (precos[servico]) { infoPreco.textContent = 'Preço estimado: R$ ' + precos[servico].toFixed(2); infoPreco.classList.remove('hidden'); } else { infoPreco.classList.add('hidden'); }
}

function mostrarParcelas() {
  document.getElementById('div-parcelas').classList.toggle('hidden', document.getElementById('forma').value !== 'Crédito parcelado');
}

async function salvar() {
  if (typeof validarFormulario === 'function' && !validarFormulario()) return;
  const dados = {
    id: editandoId || Date.now().toString(),
    nome: document.getElementById('nome').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    carro: document.getElementById('carro').value.trim(),
    placa: document.getElementById('placa').value.trim().toUpperCase(),
    data: document.getElementById('data').value.trim(),
    servico: document.getElementById('servico').value,
    detalhe: document.getElementById('detalhe').value,
    status: document.getElementById('status').value,
    forma: document.getElementById('forma').value,
    parcelas: document.getElementById('forma').value === 'Crédito parcelado' ? document.getElementById('parcelas').value : 1,
    valor: precos[document.getElementById('servico').value] || 0,
    foto: fotoTemp || ''
  };
  if (editandoId) {
    const i = orcamentos.findIndex(o => String(o.id) === String(editandoId));
    if (i >= 0) orcamentos[i] = dados;
  } else { orcamentos.push(dados); }
  localStorage.setItem('funilaria_jose', JSON.stringify(orcamentos));
  try { await setDoc(doc(db, 'orcamentos', String(dados.id)), dados); } catch(e){ console.log('Salvo só local:', e); }
  editandoId = null; fotoTemp = '';
  document.getElementById('form-cadastro').reset();
  document.getElementById('preview-foto').classList.add('hidden');
  mostrarTela('lista');
}

function renderizar() {
  const lista = document.getElementById('lista');
  const busca = (document.getElementById('busca').value || '').toLowerCase();
  const filtro = document.getElementById('filtro-status').value;
  const filtrados = orcamentos.filter(o => {
    const okBusca = (o.nome+' '+o.placa+' '+o.carro).toLowerCase().includes(busca);
    const okFiltro = !filtro || o.status === filtro;
    return okBusca && okFiltro;
  });
  document.getElementById('vazio').classList.toggle('hidden', filtrados.length !== 0);
  lista.innerHTML = filtrados.map(o => `
    <div class="bg-white p-4 rounded shadow flex gap-3">
      ${o.foto ? `<img src="${o.foto}" class="w-24 h-24 object-cover rounded">` : ''}
      <div class="flex-1">
        <p class="font-bold">${o.nome} - ${o.carro} (${o.placa})</p>
        <p class="text-sm text-gray-600">${o.servico} - ${o.detalhe} | R$ ${Number(o.valor).toFixed(2)} | ${o.data} | ${o.status}</p>
        <p class="text-sm text-gray-600">${o.telefone} | ${o.forma}</p>
        <div class="flex gap-2 mt-2">
          <button onclick="editar('${o.id}')" class="bg-yellow-400 px-3 py-1 rounded text-sm">Editar</button>
          <button onclick="excluir('${o.id}')" class="bg-red-500 text-white px-3 py-1 rounded text-sm">Excluir</button>
        </div>
      </div>
    </div>`).join('');
}

function editar(id){
  const o = orcamentos.find(x => String(x.id) === String(id)); if(!o) return;
  editandoId = id; fotoTemp = o.foto || '';
  document.getElementById('titulo-cadastro').textContent = 'Editar serviço';
  document.getElementById('nome').value = o.nome;
  document.getElementById('telefone').value = o.telefone;
  document.getElementById('carro').value = o.carro;
  document.getElementById('placa').value = o.placa;
  document.getElementById('data').value = o.data;
  document.getElementById('servico').value = o.servico;
  atualizarDetalhes();
  document.getElementById('detalhe').value = o.detalhe;
  document.getElementById('status').value = o.status;
  document.getElementById('forma').value = o.forma;
  mostrarParcelas();
  if(o.foto){ const p=document.getElementById('preview-foto'); p.src=o.foto; p.classList.remove('hidden'); }
  mostrarTela('cadastro');
}

async function excluir(id){
  if(!confirm('Excluir este orçamento?')) return;
  orcamentos = orcamentos.filter(o => String(o.id) !== String(id));
  localStorage.setItem('funilaria_jose', JSON.stringify(orcamentos));
  try{ await deleteDoc(doc(db, 'orcamentos', String(id))); }catch(e){}
  renderizar();
}

window.mostrarTela = mostrarTela;
window.atualizarDetalhes = (...a) => atualizarDetalhes(...a);
window.mostrarParcelas = (...a) => mostrarParcelas(...a);
window.salvar = (...a) => salvar(...a);
window.renderizar = (...a) => renderizar(...a);
window.editar = (...a) => editar(...a);
window.excluir = (...a) => excluir(...a);

renderizar();