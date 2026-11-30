> **Errata (2026-11-29):** este briefing dizia que o gasto do lançamento rápido aparece como "Pendente". Está errado: o lançamento rápido grava "Pago". Só o formulário "Adicionar gasto" começa em "Pendente". Ver a errata em `relatorio.md`.

# Briefing da simulação — 2026-11-29 (série 2, simulação 3: primeiro uso no visual novo)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte:** os textos visíveis em:
- `src/App.jsx` (menu e topo);
- `src/components/Home.jsx`;
- `src/components/budget/FirstMonth.jsx`, `BudgetDetailView.jsx`, `BillsPanel.jsx`, `SplitPanel.jsx` e `ReminderActions.jsx`;
- `src/components/QuickAdd.jsx`, `ExpenseList.jsx`, `ExpenseForm.jsx`, `MicButton.jsx` e `src/components/patterns/RowActions.jsx`;
- `src/utils/defaultCategories.js`.

As telas foram percorridas no navegador durante as etapas de design (28 e 29/11). O app não mudou desde então.

**Método (lição da simulação 6 da série 1):**
- As telas aparecem **uma por vez**, sempre com a pergunta "onde você toca?" e uma tarefa concreta.
- A persona não recebe o roteiro inteiro, nem sabe o que vem depois.
- Se travar numa tarefa, marca "TRAVEI" e diz por quê. A tela seguinte mostra o resultado como se alguém tivesse ajudado.

**Todas as personas já criaram a conta e entraram.** Este tema é o primeiro uso, não o cadastro.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Quem tenta controlar o dinheiro pelo celular costuma esbarrar em:
- aplicativos com muitos botões, abas e menus escondidos, em que a pessoa não sabe onde tocar;
- palavras que ninguém usa no dia a dia ("categoria", "orçamento", "lançamento", "status");
- letra pequena, ícone sem nome e botão que some quando a tela é pequena;
- ter que preencher muitos campos só para anotar o pão de R$ 8,50;
- medo de apertar errado e apagar tudo, ou de não achar depois o que anotou.

## Bloco 2 — As telas, uma por vez (Fase 2)

### Tela 1 — Início (logo depois de entrar)

- **No topo:**
  - à esquerda, um botão "☰ Menu";
  - à direita, "Letra: Normal", que muda o tamanho da letra em 4 tamanhos, e um botão de tela escura ou clara.
- **Título:** **"O que você quer anotar?"**
- **Abaixo do título:** "Seus lançamentos ficam guardados neste aparelho."
- **Dois cartões grandes, cada um com um desenho:**
  - 🏠 **"Meu dinheiro de casa"**: "Salário, contas da casa, mercado e o que sobra no mês."
  - 🏪 **"Meu negócio / vendas"**: "O que vendi, o que gastei, o fiado e se o mês deu lucro."
- **O "Menu" abre uma lista:** Início, Dinheiro de casa, Meu negócio, Minha conta e Sobre e privacidade.

**Tarefa:** "Você quer anotar os gastos da sua casa. Onde você toca?"

### Tela 2 — Primeira vez no Dinheiro de casa

- **Título:** **"Quanto entra neste mês?"**
- **Texto:** "Some o salário, os bicos e os benefícios. Depois é só anotar os gastos."
- **Campo "Quanto entra (R$)":** número grande, com "0,00" escrito em cinza. Ao lado, um botão de microfone, "Falar o valor".
- **Abaixo do campo:** "Ex.: 1.518,00".
- **Campo "Nome do mês":** já vem preenchido com "Novembro 2026".
- **Botões:** **"Começar"** (cheio) e "Quero escolher os tipos de gasto" (só texto).
- **Se tocar em "Começar" com o campo vazio,** aparece em vermelho: "Escreva quanto dinheiro entra no mês. Ex.: 1.518,00".

**Tarefa:** "Coloque quanto entra na sua casa por mês e siga."

### Tela 3 — O mês aberto (o que aparece depois de "Começar")

De cima para baixo, no celular:

1. **Volta e título:** um link "← Ver todos os meses", o título **"Novembro 2026"** e, embaixo, "Gastos do mês".
2. **Dois botões:** **"Adicionar gasto"** (cheio) e **"Importar extrato (CSV)"** (de contorno).
3. **Um quadro "⚡ Lançamento rápido":**
   - um campo com "Ex.: mercado 52,30" escrito em cinza;
   - embaixo, uma caixinha de escolher que já mostra **"Essencial"**;
   - um botão de microfone e o botão **"+ Lançar"**.
4. **Três abas lado a lado:** **"Gastos"** (a aberta), "Contas e parcelas" e "Dividir e lembrar".
5. **Na aba Gastos, três quadros, um embaixo do outro.** Cada um tem três linhas, "Limite", "Gasto" e "Disponível", cada uma com uma barrinha:
   - **"Essencial — 50%"**: Limite R$ 1.000,00 · Gasto R$ 0,00 (0,0%) · Disponível R$ 1.000,00 (100,0%), para quem pôs R$ 2.000,00;
   - **"Reserva — 20%"**: as mesmas três linhas;
   - **"Lazer — 30%"**: as mesmas três linhas.
   - Dentro de cada quadro: "Nenhum gasto", "Anote o primeiro gasto deste tipo." e um botão "Adicionar gasto".

**Tarefa:** "Você acabou de comprar pão na padaria, R$ 8,50, e já pagou. Anote isso. Onde você toca e o que escreve?"

### Tela 4 — Depois de anotar

**Pelo lançamento rápido** (escrever "pão 8,50" e tocar em "Lançar"):
- aparece em verde, embaixo do quadro: **"✓ Anotado: pão · R$ 8,50"**;
- no quadro **"Essencial"**, surge uma linha com "pão" e "R$ 8,50";
- ao lado da linha, uma caixinha de escolher amarela que diz **"Pendente"** e um botão **"⋯ Opções"**;
- a barrinha do Essencial mexe um pouquinho: "Gasto: R$ 8,50 (0,9%)".

**Pelo botão "Adicionar gasto",** abre uma janela por cima, "Adicionar gasto", com:
- "Tipo de gasto";
- "O que foi" ("Ex.: Aluguel, Mercado, Luz");
- "Valor (R$)" ("Ex.: 52,30");
- "Data (ou vencimento)";
- uma caixinha "Conta fixa (repete todo mês)" e outra "Compra parcelada";
- os botões "Cancelar" e "Salvar".

**Pelo microfone:** a pessoa fala "pão oito e cinquenta". Aparece "Ouvi: "pão 8,50". Confira e toque em Lançar.", e é preciso tocar em "Lançar".

**Tarefas:**
- (a) "O pão já está pago, mas aparece 'Pendente'. O que você faz?"
- (b) "Você errou: era R$ 9,50. Como conserta?"

### Tela 5 — O "⋯ Opções" e a caixinha "Pendente"

- **A caixinha "Pendente":** ao tocar, abre a lista "Pendente", "Pago" e "Cancelado". Com "Pago", a caixinha fica verde.
- **O botão "⋯ Opções":** abre um menu pequeno com:
  - "✏️ Editar";
  - "📁 Mover para ›", que abre outra lista: Reserva, Lazer;
  - uma linha separadora;
  - "🗑️ Apagar", em vermelho.
- **"Apagar"** pergunta antes: "Apagar gasto. Apagar "pão"?", com "Cancelar" e "Apagar".
- **"Editar"** abre a mesma janela "Editar gasto", já preenchida.

**Tarefa:** "Agora anote a conta de luz, R$ 142,00, que vence no dia 10 e ainda não foi paga. Depois diga: onde você veria que ela está para vencer?"

### Tela 6 — As outras abas

- **"Contas e parcelas":**
  - "Ainda falta pagar" e "Sobra depois de pagar tudo", com os valores;
  - a lista "Vencem nos próximos 7 dias" (as vencidas em vermelho) e quanto falta de cada compra parcelada;
  - se nada vence em 7 dias: "Nenhuma conta pendente vence nos próximos 7 dias. Quando pagar, mude o status para "Pago"";
  - o nome da aba ganha um número quando há conta perto de vencer, por exemplo "Contas e parcelas (1)", e "(1 vencida)" em vermelho.
- **"Dividir e lembrar":**
  - "Dividir as contas", com os campos "Primeira pessoa" ("Ex.: Rafael"), "Segunda pessoa" ("Ex.: Thaís") e "Como dividir";
  - embaixo, os lembretes na agenda do celular e "Para um desafio com amigos ou com quem divide as contas com você".

**Tarefa:** "Você quer saber quanto ainda vai sobrar no mês depois de pagar as contas. Onde você procura?"

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos com o código em 2026-11-29:

- O lançamento rápido cai sempre no tipo escolhido na caixinha, que começa em **"Essencial"**. Quem não muda põe o lazer no Essencial.
- **Todo gasto novo entra como "Pendente"**, mesmo o pão que já foi pago. Para marcar "Pago", é preciso tocar na caixinha amarela.
- **Os tipos padrão são abstratos**: "Essencial", "Reserva" e "Lazer", com porcentagens (50%, 20%, 30%). Não vêm "Contas da casa", "Mercado" e "Transporte".
- **Cada quadro tem três barrinhas** (Limite, Gasto e Disponível) que se mexem juntas.
- **A mesma tela tem muitos caminhos**: "Adicionar gasto" duas vezes, "Importar extrato (CSV)", "Lançar", microfone e três abas.
- **Editar e Apagar ficam escondidos** no "⋯ Opções"; o status fica numa caixinha de escolher.
- **"Contas e parcelas" só mostra a conta que tem data.** Pelo lançamento rápido, não dá para pôr data.
- **"Dividir e lembrar" junta duas coisas diferentes** numa aba só.
- **O microfone não aparece em todo celular** (só onde o navegador sabe ouvir) e precisa de um toque a mais em "Lançar".
- **A letra começa no tamanho "Normal"**; o botão "Letra" fica no topo, e só quem procura o encontra.
- **As palavras "Lançamento rápido", "Importar extrato (CSV)", "status" e "Limite"** podem ser estranhas para quem lê pouco.
