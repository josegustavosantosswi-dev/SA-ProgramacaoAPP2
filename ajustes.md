# SISTEMA DE GERENCIAMENTO — FUNILARIA DO JOSÉ

## 1. Sobre o projeto

O projeto Funilaria do José foi feito para ajudar na organização de uma oficina de funilaria e pintura.

A ideia é facilitar o cadastro dos clientes, dos carros e dos serviços, além de ajudar a controlar os orçamentos e os pagamentos. Assim, fica mais fácil encontrar as informações e acompanhar o trabalho da oficina.

## 2. Tecnologias utilizadas

- **HTML:** para montar a estrutura da página.
- **CSS:** para deixar o sistema organizado e bonito.
- **JavaScript:** para fazer as funções funcionarem.
- **Python:** para criar uma versão do sistema pelo terminal.
- **Firebase:** para guardar os dados na nuvem.
- **LocalStorage:** para salvar informações no navegador.

## 3. HTML — Estrutura da página

O arquivo `index.html` é responsável pela parte principal da página. Nele estão os campos, botões e as duas telas do sistema.

Na tela inicial, aparecem os orçamentos, os indicadores, a pesquisa e os filtros. Já na tela de cadastro, é possível colocar os dados do cliente, do veículo, escolher o serviço e informar a forma de pagamento.

Separei essas partes para deixar o sistema mais fácil de usar e encontrar as informações.

## 4. CSS — Aparência do sistema

O arquivo `style.css` foi usado para cuidar da aparência do projeto.

Nele estão as cores, os botões, os campos, as imagens e a organização dos cards. Procurei deixar tudo bem distribuído para que a página não fique confusa e seja fácil de utilizar.

## 5. JavaScript — Funcionamento

O arquivo `script.js` é responsável por fazer as funções da página funcionarem.

Ele permite cadastrar orçamentos, pesquisar serviços, filtrar os resultados, calcular preços e visualizar fotos dos veículos.

Algumas funções utilizadas são:

- `salvar()`: cadastra um orçamento.
- `editar(id)`: permite alterar um cadastro.
- `excluir(id)`: remove um cadastro.
- `renderizar()`: atualiza a lista de serviços.
- `carregarDoFirebase()`: busca os dados salvos no banco.

Uma coisa importante é que as funções estão separadas, o que facilita encontrar cada parte do código quando preciso fazer alguma alteração.

## 6. Firebase — Armazenamento

O arquivo `firebase.js` faz a conexão com o Firebase Firestore.

Ele permite que os orçamentos sejam salvos na nuvem, na coleção `orcamentos`. Também utilizo o LocalStorage para guardar os dados no próprio navegador.

## 7. Python — Versão pelo terminal

O arquivo `app.py` foi criado para ter uma versão do sistema que funciona pelo terminal.

Nele, é possível cadastrar clientes, informar os veículos, escolher os serviços, calcular os valores e consultar os orçamentos.

Também utilizei funções e `match case` para organizar as opções e deixar o código mais fácil de entender.

## 8. Organização dos arquivos

Cada arquivo tem sua própria função: o HTML monta a página, o CSS cuida da aparência, o JavaScript faz as funcionalidades, o Firebase guarda os dados e o Python executa uma versão pelo terminal.

Essa separação ajuda a manter o projeto organizado. A versão Python ainda funciona separadamente da versão web.

## 9. Como executar no VS Code

**Para abrir a versão web:**

1. Abra a pasta do projeto no VS Code.
2. Confira se os arquivos estão na mesma pasta.
3. Abra o `index.html` usando o Live Server.
4. Teste os cadastros e as outras funções.

**Para executar o Python:**

Abra o terminal do VS Code e digite:

```bash
python app.py
```

Depois, escolha uma das opções que aparecem na tela.

## 10. O que precisa ser corrigido

Durante os testes e a análise do código, percebi cinco problemas que ainda precisam ser resolvidos:

1. **Editar:** a função de edição não está funcionando corretamente.
2. **Excluir:** a função de exclusão também não está funcionando e precisa remover os dados do Firebase.
3. **Validação:** melhorar a conferência de informações como telefone, placa e data.
4. **Erros:** tratar melhor as falhas que podem acontecer ao salvar ou consultar os dados.
5. **Integração:** conectar o Python ao banco de dados da versão web para compartilhar os mesmos registros.

## 11. Conclusão

Com esse projeto, consegui trabalhar com diferentes linguagens e entender melhor como elas podem ser utilizadas juntas no desenvolvimento de um sistema.

Gostei principalmente de poder criar uma interface onde é possível cadastrar clientes, organizar os serviços e acompanhar os orçamentos. O projeto ainda tem alguns erros que precisam ser corrigidos, principalmente nas funções de editar e excluir, mas já possui uma boa estrutura e pode receber novas melhorias.