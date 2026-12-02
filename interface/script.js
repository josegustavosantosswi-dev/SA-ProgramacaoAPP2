import { db } from './firebase.js';
import { collection, getDocs, setDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// ===== BANCO DE DADOS =====
// Pega o que já tava salvo. Se não tiver nada, começa vazio.
let orcamentos = JSON.parse(localStorage.getItem('funilaria_jose') || '[]');
let editandoId = null;
let fotoTemp = '';

// Preços base de cada serviço
const precos = {
  'Pintura': 2500,
  'Funilaria': 800,
  'Polimento': 350,
  'Martelinho de ouro': 450
};

const detalhesPorServico = {
  'Pintura': ['Pintura completa', 'Pintura parcial', 'Pintura de para-choque', 'Pintura de capô'],
  'Funilaria': ['Para-choque', 'Porta', 'Capô', 'Lateral', 'Teto'],
  'Polimento': ['Polimento completo', 'Polimento de farol', 'Vitrificação'],
  'Martelinho de ouro': ['Porta', 'Capô', 'Teto', 'Para-lama']
};

// ===== SALVAR NO BANCO (PERSISTÊNCIA) =====
async function salvarNoBanco() {
  localStorage.setItem('funilaria_jose', JSON.stringify(orcamentos));
  // Salva também no Firebase
  for (const o of orcamentos) {
    await setDoc(doc(db, "orcamentos", String(o.id)), o);
  }
}

// ===== TROCAR DE TELA =====
function mostrarTela(tela) {
  document.getElementById('tela-lista').classList.toggle('hidden', tela !== 'lista');
  document.getElementById('tela-cadastro').classList.toggle('hidden', tela !== 'cadastro');
  if (tela === 'lista') {
    renderizar();
  }
  if (tela === 'cadastro' && editandoId === null) {
    document.getElementById('titulo-cadastro').textContent = 'Cadastro de serviço';
  }
}

// ===== DETALHES E PREÇO =====
function atualizarDetalhes() {
  const servico = document.getElementById('servico').value;
  const detalhe = document.getElementById('detalhe');
  const infoPreco = document.getElementById('info-preco');
  detalhe.innerHTML = '<option value="">Escolha...</option>';
  if (detalhesPorServico[servico]) {
    detalhesPorServico[servico].forEach(d => {
      detalhe.innerHTML += `<option value="${d}">${d}</option>`;
    });
  }
  if (precos[servico]) {
    infoPreco.textContent = 'Preço estimado: R$ ' + precos[servico].toFixed(2);
    infoPreco.classList.remove('hidden');
  } else {
    infoPreco.classList.add('hidden');
  }
}

function mostrarParcelas() {
  const forma = document.getElementById('forma').value;
  document.getElementById('div-parcelas').classList.toggle('hidden', forma !== 'Crédito parcelado');
}

// ===== MÁSCARA DA DATA =====
document.getElementById('data').addEventListener('input', function(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 8);
  if (v.length >= 5) v = v.slice(0, 2) + '/' + v.slice(2, 4) + '/' + v.slice(4);
  else if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});

// ===== FOTO =====
document.getElementById('foto').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    fotoTemp = ev.target.result;
    const preview = document.getElementById('preview-foto');
    preview.src = fotoTemp;
    preview.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

// ===== CREATE + UPDATE - SALVAR =====
function salvar() {
  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const carro = document.getElementById('carro').value.trim();
  const placa = document.getElementById('placa').value.trim();
  const data = document.getElementById('data').value.trim();
  const servico = document.getElementById('servico').value;
  const detalhe = document.getElementById('detalhe').value;
  const status = document.getElementById('status').value;
  const forma = document.getElementById('forma').value;
  const parcelas = document.getElementById('forma').value === 'Crédito parcelado' ? document.getElementById('parcelas').value : '1';
  const preco = precos[servico] || 0;

  if (!nome || !carro || !placa || !servico) {
    alert('Preencha nome, carro, placa e serviço!');
    return;
  }

  if (editandoId !== null) {
    // UPDATE - EDITAR
    const i = orcamentos.findIndex(o => o.id === editandoId);
    orcamentos[i] = { ...orcamentos[i], nome, telefone, carro, placa, data, servico, detalhe, status, forma, parcelas, preco, foto: fotoTemp || orcamentos[i].foto };
    editandoId = null;
    fotoTemp = '';
  } else {
    // CREATE - CADASTRAR
    orcamentos.push({
      id: Date.now(),
      nome, telefone, carro, placa, data, servico, detalhe, status, forma, parcelas, preco,
      foto: fotoTemp
    });
    fotoTemp = '';
  }

  salvarNoBanco();
  limparFormulario();
  mostrarTela('lista');
}

// ===== READ - LISTAR + BUSCA + FILTRO + RESUMO =====
function renderizar() {
  const lista = document.getElementById('lista');
  const busca = document.getElementById('busca').value.toLowerCase();
  const filtro = document.getElementById('filtro-status').value;

  const filtrados = orcamentos.filter(o => {
    const texto = (o.nome + ' ' + o.carro + ' ' + o.placa).toLowerCase();
    const passaBusca = texto.includes(busca);
    const passaFiltro = filtro === 'Todos' || o.status === filtro;
    return passaBusca && passaFiltro;
  });

  // Resumo
  let totalDia = 0, prontos = 0;
  orcamentos.forEach(o => { totalDia += o.preco; if (o.status === 'Pronto') prontos++; });
  document.getElementById('total-dia').textContent = 'R$ ' + totalDia.toFixed(2);
  document.getElementById('total-servicos').textContent = orcamentos.length;
  document.getElementById('total-prontos').textContent = prontos;

  lista.innerHTML = '';
  if (filtrados.length === 0) {
    lista.innerHTML = '<p style="text-align:center">Nenhum serviço encontrado.</p>';
    return;
  }

  filtrados.forEach(o => {
    lista.innerHTML += `
      <div class="card">
        ${o.foto ? `<img src="${o.foto}" style="width:100%;border-radius:8px">` : ''}
        <strong>${o.nome} - ${o.carro} (${o.placa})</strong><br>
        📞 ${o.telefone || '-'} | 📅 ${o.data || '-'}<br>
        ${o.servico} - ${o.detalhe}<br>
        R$ ${o.preco.toFixed(2)} - ${o.forma} ${o.forma === 'Crédito parcelado' ? o.parcelas + 'x' : ''} - ${o.status}<br><br>
        <button onclick="editar(${o.id})">✏️ Editar</button>
        <button onclick="excluir(${o.id})">🗑️ Excluir</button>
      </div>
    `;
  });
}

// ===== EDITAR =====
function editar(id) {
  const o = orcamentos.find(x => x.id === id);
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
  if (o.forma === 'Crédito parcelado') document.getElementById('parcelas').value = o.parcelas;
  fotoTemp = o.foto || '';
  if (o.foto) {
    const preview = document.getElementById('preview-foto');
    preview.src = o.foto;
    preview.classList.remove('hidden');
  }
  editandoId = id;
  document.getElementById('titulo-cadastro').textContent = 'Editar serviço';
  mostrarTela('cadastro');
}

// ===== DELETE - EXCLUIR =====
function excluir(id) {
  if (confirm('Excluir esse serviço?')) {
    orcamentos = orcamentos.filter(o => o.id !== id);
    salvarNoBanco();
    renderizar();
  }
}

function limparFormulario() {
  document.getElementById('nome').value = '';
  document.getElementById('telefone').value = '';
  document.getElementById('carro').value = '';
  document.getElementById('placa').value = '';
  document.getElementById('data').value = '';
  document.getElementById('servico').value = '';
  document.getElementById('detalhe').innerHTML = '<option value="">Escolha o serviço primeiro</option>';
  document.getElementById('info-preco').classList.add('hidden');
  document.getElementById('preview-foto').classList.add('hidden');
  document.getElementById('foto').value = '';
}

// Ao abrir, já mostra a lista salva
async function carregarDoFirebase() {
  try {
    const snap = await getDocs(collection(db, "orcamentos"));
    if (!snap.empty) {
      orcamentos = snap.docs.map(d => d.data());
      localStorage.setItem('funilaria_jose', JSON.stringify(orcamentos));
    }
  } catch (e) {
    console.log("Sem internet, usando lista local");
  }
  renderizar();
}
carregarDoFirebase();
// ENTER PULA PRO PRÓXIMO CAMPO
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const campos = Array.from(document.querySelectorAll('input, select, textarea')).filter(c => c.offsetParent !== null);
    const atual = campos.indexOf(document.activeElement);

    if (atual !== -1) {
      e.preventDefault();
      if (atual < campos.length - 1) {
        campos[atual + 1].focus();
      } else {
        salvar();
      }
    }
  }
});
function trocarFoto(event) {
  const arquivo = event.target.files[0];
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = function(e) {
    document.getElementById('fotoVeiculo').src = e.target.result;
  };
  leitor.readAsDataURL(arquivo);
}
function calcularPreco() {
  const valor = document.getElementById('valor');
  const total = document.getElementById('valorTotal');
  if (valor && total) total.value = valor.value;
}


window.salvar = salvar;
window.mostrarTela = mostrarTela;
window.trocarFoto = trocarFoto;
window.atualizarDetalhes = atualizarDetalhes;
window.calcularPreco = calcularPreco;
window.mostrarParcelas = mostrarParcelas;