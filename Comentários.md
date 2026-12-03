# Devolutiva formativa — B4 da SA

**Estudante:** José Gustavo  
**Turma:** Rio Negrinho — Tarde  
**Unidade Curricular:** Programação de Aplicativos  
**Projeto:** Sistema de orçamentos de funilaria  
**Atividade:** Banco de dados e operações CRUD  
**Referência da revisão:** 02/12/2026  
**Arquivos analisados:** `banco_de_dados/crud.sql`, `banco_de_dados/estrutura.sql`, `interface/script.js` e `codigo/app.py`

## O que você já conseguiu desenvolver

José Gustavo, na etapa anterior, seu sistema já permitia cadastrar, editar e excluir orçamentos pela interface.

Nesta entrega, você acrescentou uma estrutura SQL, comandos CRUD e integração com Firebase.

O projeto apresenta uma evolução na persistência das informações, embora ainda seja necessário organizar melhor as diferentes formas de armazenamento utilizadas.

Pontos positivos identificados:

- Criação de um script SQL para armazenar serviços.
- Implementação dos comandos INSERT, SELECT, UPDATE e DELETE.
- Integração do JavaScript com o Firestore.
- Utilização da função `setDoc()` para gravar orçamentos.
- Utilização de `getDocs()` para recuperar os registros.
- Armazenamento local como apoio à interface.
- Organização dos serviços, valores e situações dos orçamentos.

## Comparação com a devolutiva anterior

### 1. Persistência dos orçamentos — PARCIALMENTE ATENDIDO

O Firebase permite gravar e recuperar informações.

Entretanto, não foi identificada a operação de exclusão remota no JavaScript analisado.

### 2. Conhecimento dos comandos SQL — ATENDIDO NO SCRIPT

As quatro operações CRUD estão representadas no arquivo SQL.

### 3. Integração entre Python e banco relacional — PENDENTE

Não foi identificada uma conexão SQL no arquivo `codigo/app.py`.

## O que precisa ser corrigido

### 4. Corrigir a exclusão dos orçamentos no Firebase

O JavaScript utiliza `setDoc()` e `getDocs()`, mas não apresenta uma chamada a `deleteDoc()` no código analisado.

Isso pode gerar a seguinte situação:

1. O usuário exclui um orçamento pela interface.
2. O registro desaparece do armazenamento local.
3. O registro continua existindo no Firebase.
4. Ao sincronizar novamente, o orçamento pode reaparecer.

**Como melhorar:** implementar a exclusão remota utilizando o identificador do orçamento.

Exemplo:

    await deleteDoc(
        doc(db, "orcamentos", String(id))
    );

Importe a função `deleteDoc` e trate possíveis erros antes de confirmar a exclusão ao usuário.

### 5. Definir a fonte principal dos dados

Atualmente, existem três estratégias identificadas no projeto:

- Arquivos SQL.
- Firebase.
- localStorage.

É necessário esclarecer qual delas representa o armazenamento oficial da aplicação.

Caso mantenha os arquivos SQL apenas como demonstração da atividade, explique essa decisão no README.

### 6. Proteger as informações dos clientes

Os orçamentos possuem campos como nome, telefone e placa do veículo.

Utilize exclusivamente informações fictícias nos testes e revise as regras de acesso do Firestore.

Também é importante tratar falhas de comunicação com o banco remoto.

## Testes recomendados

| Teste | Resultado esperado |
|---|---|
| Cadastrar um orçamento e atualizar a página | O registro permanece disponível |
| Alterar a situação para Pronto | O mesmo registro recebe a atualização |
| Excluir um orçamento e abrir outro navegador | O registro não reaparece |
| Simular ausência de internet | A aplicação informa a falha |
| Executar os comandos SQL em uma base de teste | As quatro operações produzem os resultados esperados |

## Prioridades para a próxima versão

- [ ] Implementar a exclusão remota no Firebase.
- [ ] Definir a fonte oficial dos dados.
- [ ] Revisar as regras de acesso ao Firestore.
- [ ] Demonstrar as operações CRUD.
- [ ] Documentar a estratégia de armazenamento.

## Mensagem final

José Gustavo, o sistema possui funcionalidades adequadas ao gerenciamento de orçamentos de uma oficina.

O principal desafio agora é garantir que as operações realizadas na interface sejam refletidas corretamente no banco.

Na apresentação final, demonstre que um orçamento excluído ou alterado possui o mesmo comportamento independentemente do navegador utilizado.
