# Briefing da simulação — 2026-11-30 (série 2, simulação 6: Negócio e MEI hoje)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte, conferida no código** (lição da errata da simulação 3):
- `src/components/BusinessModule.jsx`: lista, período, abas, botões e lançamento rápido;
- `src/components/PeriodList.jsx` e `src/components/forms/PeriodForm.jsx`;
- `src/components/forms/IncomeForm.jsx` e `ExpenseFormBusiness.jsx`;
- `src/components/CloseDayCard.jsx` e `src/utils/closeDay.js`;
- `src/components/ReceivablesPanel.jsx`, `ReceivableActions.jsx` e `src/utils/receivables.js`: o texto da cobrança;
- `src/components/PeriodSummary.jsx`, `ProfitByProduct.jsx`, `ParetoChart` e `AnnualReport.jsx`;
- `src/utils/quickEntry.js`: a frase "vendi 3 marmitas de 18 pra Joana fiado".

**Método:**
- As telas aparecem **uma por vez**, sempre com uma tarefa do negócio da persona e a pergunta "o que você faz?".
- Cada persona grava a resposta de uma tela antes de abrir a seguinte.

**Todas as personas já têm conta e escolheram "Meu negócio / vendas" no Início.**

## Bloco 1 — Problema (Fase 1, sem citar o app)

Quem tem um pequeno negócio (vende comida, doce, roupa, faz unha, conserta coisas, tem uma barraca ou um salão) costuma:
- misturar o dinheiro do negócio com o de casa;
- vender fiado e anotar num caderno, ou de cabeça;
- olhar a maquininha ou o Pix, que mostram o que entrou, mas não o que saiu (ingrediente, gás, transporte, embalagem);
- chegar ao fim do mês sem saber se teve lucro ou se só girou dinheiro;
- correr atrás de cliente que deve, com vergonha de cobrar;
- juntar papel para o contador ou para a declaração anual do MEI na última hora.

## Bloco 2 — As telas, uma por vez (Fase 2)

### Tela 1 — "Meu negócio", vazio

- **Título:** "Meu negócio" e, embaixo, "O que vendeu, o que gastou, o fiado e se o mês deu lucro."
- **No meio:** um desenho e "Nenhum período ainda", com "Crie o primeiro período (um mês, por exemplo) para anotar as vendas e os gastos do negócio." e o botão **"Criar o primeiro período"**.
- **Ao tocar,** abre uma janela "Novo período" com o campo "Nome do período" ("Ex.: Novembro 2026. Depois você anota as vendas e os gastos dentro dele.").

**Tarefa:** "Você quer começar a anotar o seu negócio neste mês. O que faz? Que nome dá?"

### Tela 2 — Dentro do período: anotar vendas e gastos

- **No topo:** "← Ver todos os períodos", o título "Novembro 2026" e "Vendas e gastos deste período". Os botões **"Adicionar venda"** (cheio) e **"Adicionar gasto"**.
- **Três abas:** **"Vendas e gastos"** (a aberta), "Resumo e lucro" e "Gráficos".
- **O quadro "⚡ Lançamento rápido":**
  - um campo com "Ex.: vendi 3 marmitas de 18 pra Joana fiado";
  - uma caixinha que começa em "Venda (entrou)" e tem também "Gasto (saiu)";
  - o microfone e "+ Lançar".
- **O que o lançamento rápido entende:**
  - "vendi 3 marmitas de 18 pra Joana fiado" vira uma venda de R$ 54,00, "3 marmitas", **fiado**, cliente Joana;
  - "gastei 40 de gás" vira um gasto de R$ 40,00, mesmo com a caixinha em "Venda".
  - Aparece "✓ Anotado: …".
- **"Adicionar venda"** abre uma janela com:
  - "O que foi" ("Ex.: Venda de bolo, Corte de cabelo"), "Valor (R$)" e "Data";
  - "Produto (opcional)" ("Junta as vendas do mesmo produto. Ex.: Marmita");
  - "Quanto custou fazer (R$, opcional)" ("Para ver o lucro de cada produto.");
  - a caixinha **"Ainda não recebi (fiado)"**, que abre "Nome do cliente" e "WhatsApp do cliente (opcional)".
- **"Adicionar gasto"** abre:
  - "O que foi" ("Ex.: Ingredientes, Gás, Embalagem"), "Valor (R$)" e "Data";
  - "Para qual produto (opcional)" ("Entra no custo desse produto. Ex.: embalagem da Marmita").
- **Embaixo, duas listas,** "Vendas" e "Gastos". Cada linha tem o botão "⋯ Opções", com Editar e Remover.

**Tarefa:** "Anote três coisas do seu dia de hoje: uma venda à vista, uma venda fiado (com o nome do cliente) e um gasto. Diga por onde faz cada uma e o que escreve."

### Tela 3 — "Fechar o dia"

Na mesma aba, um quadro **"Fechar o dia"**:
- **O botão "Fechar o dia de hoje"** abre: "Quanto entrou hoje em cada forma? Deixe em branco o que não teve.", com três campos: **Dinheiro**, **Pix** e **Cartão**, e o botão "Salvar o dia". Aparece "Dia fechado: R$ 380,00 em vendas." Cada forma vira uma venda "Vendas do dia".
- **Se faz 3 dias ou mais sem anotar vendas,** aparece antes: "Faz 5 dias que você não anota vendas. Sem problema: lance só o total da semana.", com o botão **"Lançar o total da semana"** (os mesmos três campos).
- **O que não entra aí:** o gasto. O "Fechar o dia" é só de vendas.

**Tarefa:** "Você passou o dia vendendo e não anotou nada. À noite, quer resolver em um minuto. O que faz? Serve para o seu negócio?"

### Tela 4 — "Quem me deve" e a cobrança

- **Na lista dos períodos,** a aba **"Quem me deve (3)"** mostra "Quem me deve: R$ 162,00" e, para cada venda fiado, o cliente, o valor, o que foi, a data e o período.
- **Cada linha tem dois botões:**
  - **"Cobrar"** abre o WhatsApp com a mensagem pronta: "Oi, Joana! Tudo bem? Passando pra lembrar do valor de R$ 54,00 referente a 3 marmitas do dia 12/11/2026. Pode ser por Pix. Obrigado(a)!" Se o WhatsApp do cliente foi anotado, abre a conversa direto; se não, a pessoa escolhe o contato;
  - **"Recebi"** tira a venda da lista e a marca como recebida.
- **Na mesma aba ficam:**
  - "Ligar avisos no celular", que avisa do fiado com o site fechado só no Chrome do Android, com o app instalado;
  - "Mandar o resumo da semana no WhatsApp".

**Tarefa:** "A Joana está te devendo há duas semanas. O que você faz? Mandaria essa mensagem como está? E quando ela pagar?"

### Tela 5 — "Resumo e lucro" e "Gráficos"

- **Na lista dos períodos,** cada período mostra:
  - o **Resultado** (quanto sobrou), em verde ou vermelho;
  - Receitas e Despesas;
  - **"Sobra a cada R$ 100"** (por exemplo, R$ 28,00).
- **Dentro do período, a aba "Resumo e lucro":**
  - "Resumo do período", com o Resultado em letra grande, Receitas, Despesas e "Ainda a receber (fiado)";
  - um quadro "lucro por produto", com as colunas **Produto, Vendeu, Custou e Lucro**. Para o produto sem custo informado, aparece "informe o custo".
- **A aba "Gráficos":**
  - "De onde vem mais dinheiro": "As vendas que mais trazem dinheiro aparecem primeiro. Poucas costumam somar quase tudo.";
  - "Para onde vai mais dinheiro": "Os gastos que mais pesam aparecem primeiro. Cortar neles faz mais diferença.";
  - na lista dos períodos, um gráfico com os meses lado a lado.

**Tarefa:** "Novembro acabou. Você quer saber se o negócio deu lucro e qual produto dá mais dinheiro. Onde procura? Entende o que vê?"

### Tela 6 — "Relatório do ano" e a planilha

- **Na lista dos períodos,** dois botões: **"Relatório do ano"** e **"Cópia e planilha"**, que abre "Salvar cópia dos períodos", "Baixar planilha (Excel)" e "Trazer uma cópia de volta".
- **O "Relatório do ano":**
  - "O faturamento de cada mês, para a declaração anual do MEI e para o contador.";
  - uma tabela por mês, com Vendido, Já recebido, Gastos, Sobrou e o Total, e "Faturamento de 2026: R$ …";
  - o botão **"Baixar para o contador"**, que baixa uma planilha;
  - embaixo do total: "É o valor que o MEI informa na declaração anual (DASN-SIMEI). Confira com seu contador.";
  - o aviso: "Este site não envia nada à Receita Federal: a declaração é você quem faz, no Portal do Empreendedor."

**Tarefa:** "Em maio você precisa declarar o faturamento do ano do MEI (ou mandar para o contador). Isso te ajuda? O que faria com essa tabela?"

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos no código em 2026-11-30:

- **Não tem estoque** (quanto tem de cada produto, o que acabou).
- **Não separa o pró-labore** (o que é salário do dono) nem paga comissão de funcionário.
- **Não tem venda parcelada no cartão** nem taxa da maquininha descontada sozinha.
- **Não tem aviso do teto do MEI** (R$ 81 mil por ano) nem lembrete do DAS. O lembrete do DAS foi retirado.
- **O período não é criado sozinho** a cada mês: é preciso criar ou copiar.
- **"Fechar o dia" é só de vendas;** os gastos do dia vão um por um.
- **Os gastos não têm tipo** (ingrediente, gás, transporte) além da descrição livre.
- **Casa e negócio ficam em módulos separados.** O app não junta os dois, nem mostra o que saiu do negócio para casa.
- **A cobrança abre o WhatsApp com o texto pronto,** mas não guarda se você já cobrou nem quantas vezes.
- **Não conecta com a maquininha, o Pix ou o banco;** tudo é digitado ou falado.
- **O app é de uma pessoa só,** sem revisão de fora; o suporte é por e-mail.
