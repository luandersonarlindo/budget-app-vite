# Briefing da simulação — 2026-11-29 (série 2, simulação 5: hábito em 30 dias)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte, conferida no código** (lição da errata da simulação 3):
- `src/components/budget/ReminderActions.jsx` e `src/utils/calendar.js`: lembretes na agenda;
- `src/components/AlertsToggle.jsx`, `src/utils/alerts.js` e `public/sw.js`: avisos no celular, com o site fechado só onde o navegador deixa, no máximo a cada 12 horas;
- `src/components/ShareWeekButton.jsx` e `src/utils/weekSummary.js`: resumo da semana;
- `src/utils/autoMonth.js`: mês novo automático;
- `src/components/BackupBanner.jsx` e `src/utils/backup.js`: lembrete de cópia;
- `src/components/BudgetModule.jsx:223`: o lançamento rápido grava o gasto como "Pago", com a data de hoje.

**Método:** o mês é contado **uma semana por vez** (Semana 1 → 4, mais a virada do mês). Em cada semana, a persona conta, como num diário:
- quantas vezes abriu o app;
- o que anotou e o que deixou de anotar;
- o que a fez lembrar ou esquecer;
- se ainda está usando.

Se parar, escreve "PAREI NA SEMANA N" e diz por quê. Nas semanas seguintes, conta se voltou ou não.

**As personas já criaram a conta e anotaram o primeiro gasto no dia 1.** O tema é o que vem depois.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Muita gente começa a anotar os gastos e para em poucos dias:
- esquece de abrir;
- acha chato anotar coisa pequena;
- um dia ruim de dinheiro tira a vontade de olhar;
- o mês vira e não sabe onde parou;
- o caderno fica na bolsa, o app fica perdido entre os outros.

Os avisos do celular viram barulho, e a pessoa desliga todos. Planilha e aplicativo começam animados e terminam abandonados no dia 10.

## Bloco 2 — O mês, uma semana por vez (Fase 2)

### Semana 1 (dias 1 a 7) — O que o app oferece para lembrar

Na tela do mês, na aba **"Dividir e lembrar"**, existe um quadro **"Lembretes na agenda do celular"**:
- **O texto:** "Estes botões colocam o lembrete na agenda do seu celular. Funciona em qualquer celular, mesmo com o site fechado."
- **"Me lembrar toda semana":** baixa ou compartilha um arquivo de agenda. A pessoa precisa abrir o arquivo e confirmar na agenda. Depois disso, **todo domingo às 19h**, a agenda mostra "Anotar os gastos da semana".
- **"Avisar as contas fixas (n)":** aparece só para quem marcou alguma "Conta fixa". Coloca na agenda "Vence hoje: Aluguel", com aviso um dia antes.
- **"Ligar avisos no celular":** "Avisa um dia antes de cada conta vencer e do fiado, mesmo com o site fechado." Os avisos com o site fechado só existem no Chrome do Android, com o app instalado na tela inicial, e chegam no máximo duas vezes por dia. No iPhone e nos outros navegadores aparece: "Neste aparelho, o aviso aparece quando você abre o site; para receber com o site fechado, use os lembretes na agenda."
- **"Mandar o resumo da semana no WhatsApp"**, com o texto "Para um desafio com amigos ou com quem divide as contas com você."

**Nada disso aparece sozinho:** a pessoa só vê se abrir a aba "Dividir e lembrar".

**Anotar:** pelo lançamento rápido ("pão 8,50" + Lançar, ou falando), o gasto entra como pago, com a data de hoje. Leva poucos segundos.

**Perguntas da semana:** você ligaria algum desses lembretes? Qual? Quantas vezes abriu o app nesta semana? O que anotou?

### Semana 2 (dias 8 a 14) — O primeiro domingo e a semana do meio

- **No domingo às 19h**, quem ligou "Me lembrar toda semana" vê na agenda: "Anotar os gastos da semana". Tocar abre o lembrete na agenda, não o app; na descrição está escrito "Abra o Budget App e anote o que gastou na semana:" e o endereço do app.
- **O resumo da semana, se mandado no WhatsApp:**
  ```
  📒 Minha semana (08/12 a 14/12)
  Gastei R$ 186,40 em 9 anotações.
  • Essencial: R$ 142,00
  • Lazer: R$ 44,40
  Ainda sobram R$ 1.613,60 no mês.

  Anotado no Budget App
  ```
- **Quem não anotou na semana** recebe, no resumo, "Não anotei gastos nesta semana."
- **Desde o primeiro lançamento, para quem nunca salvou uma cópia**, aparece no topo uma faixa: "Você ainda não salvou uma cópia dos seus dados.", com o botão para salvar. Ela pode ser adiada e volta quando a última cópia tem mais de 7 dias ("Sua última cópia foi há N dias.").

**Perguntas da semana:** o lembrete de domingo funcionou para você? Mandaria o resumo para alguém? Para quem? Quantos dias anotou?

### Semana 3 (dias 15 a 21) — O meio do mês

- **O app não manda nada novo** por conta própria, a não ser:
  - o aviso de conta vencendo, para quem ligou os avisos e marcou contas com data;
  - o lembrete de domingo, na agenda.
- **Quem deixou de anotar uns dias** encontra o mês como deixou: o app não pergunta "o que você gastou ontem?" e não tem um "anotar vários de uma vez".
- **Na tela do mês**, a barrinha de cada tipo de gasto mostra quanto já foi do limite: amarela perto do limite, vermelha quando passa.

**Perguntas da semana:** você ainda abre o app? O que aconteceu nesta semana com o seu dinheiro? Se deixou de anotar, voltou a anotar o que faltou?

### Semana 4 (dias 22 a 30) — O fim do mês

- **O que sobra:** a tela do mês mostra quanto foi gasto em cada tipo. A aba "Contas e parcelas" mostra "Sobra depois de pagar tudo".
- **Não existe** comparação com o mês passado, meta de economia, "quanto posso gastar por dia" nem um resumo do mês pronto, a não ser o resumo da semana.

**Perguntas da semana:** chegou ao fim do mês anotando? O app te disse algo útil sobre o mês? Deu para saber para onde foi o dinheiro?

### A virada do mês (dia 1 do mês seguinte)

- **Quem marcou alguma conta fixa ou parcela:** no primeiro acesso do mês novo, o app cria o mês sozinho ("Janeiro 2027"), com o mesmo valor que entra e as contas fixas e parcelas que continuam. No topo aparece: "Janeiro começou: 3 contas fixas ou parcelas já estão aí."
- **Quem não marcou nenhuma conta fixa nem parcela:** o app **não cria o mês**. A pessoa vê a lista dos meses, com Dezembro, e precisa tocar em "Novo mês" e preencher o nome e o valor de novo.

**Perguntas:** você abriria o app no dia 1? Continuaria no segundo mês?

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos no código em 2026-11-29:

- **Os lembretes não vêm ligados**, e ficam numa aba ("Dividir e lembrar") que a pessoa precisa abrir.
- **O lembrete da agenda depende de baixar um arquivo** e confirmar na agenda, o que é difícil para quem não está acostumado.
- **Os avisos com o site fechado só existem no Chrome do Android**, com o app instalado. No iPhone, o aviso só aparece com o site aberto.
- **Os avisos falam de contas vencendo e de fiado**, não de "você não anota há 3 dias".
- **Não há** sequência de dias, meta, comparação com o mês passado nem resumo do mês.
- **Quem pulou dias** não tem um jeito de anotar vários gastos atrasados de uma vez no Dinheiro de casa (no Negócio, existe o "Fechar o dia").
- **O resumo da semana conta só os gastos com data.** Os do lançamento rápido têm data; os antigos, sem data, não entram.
- **O lembrete de domingo abre a agenda**, não o app.
- **O mês novo só é criado sozinho para quem tem conta fixa ou parcela**, e só quando a pessoa abre o app. Os outros precisam criar o mês na mão.
