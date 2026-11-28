# Briefing — simulação 6 (Primeiro uso), 2026-11-20

Versão do app: igual à da simulação 2 (commit 5b5707e; nada mudou em src/). Bloco 1 reaproveitado. Bloco 2 reescrito como roteiro de primeiro uso, tela por tela, a partir do código (src/App.jsx, BudgetList.jsx, BudgetForm.jsx, BudgetModule.jsx, budget/BudgetDetailView.jsx, QuickAdd.jsx, BusinessModule.jsx), com os textos literais. Não percorri no Chrome porque o navegador do usuário tem dados próprios em localhost:5173 e o primeiro uso exige estado vazio; os textos e comportamentos foram conferidos no código (ex.: handleSalvar retorna sem mensagem se nome/valor vazio).

## Bloco 1 — Problema (Fase 1, sem citar o app)

No Brasil, a maioria das pessoas controla dinheiro de um jeito improvisado:

- **Caderninho ou bloco de notas do celular**: anota algumas contas, esquece outras, perde o caderno.
- **Planilha** (Excel ou Google Sheets): quem sabe montar usa; quem não sabe baixa um modelo pronto e larga em duas semanas.
- **App do banco** (Nubank, Inter, Caixa, Bradesco): mostra o extrato e às vezes separa por categoria, mas cada banco mostra só o seu, e o dinheiro está espalhado entre conta, cartão, Pix, dinheiro vivo.
- **"Olho o saldo e torço"**: muita gente só sabe que o dinheiro acabou quando acaba. Chega no dia 20 sem saber para onde foi o salário.
- **Contas fixas e parcelas**: aluguel, luz, internet, cartão parcelado, empréstimo consignado, carnê. É fácil esquecer uma e pagar juros.
- **Pequeno negócio / MEI**: quem vende comida, doce, roupa, faz unha ou conserta coisas costuma misturar o dinheiro do negócio com o de casa. Vende fiado e anota no caderno. A maquininha mostra o que entrou, mas não o que saiu (ingrediente, gás, transporte, embalagem). No fim do mês, a pessoa não sabe se teve lucro ou se só girou dinheiro.
- **Dividir com outras pessoas**: casal que divide contas, filho que ajuda os pais, família que junta dinheiro — tudo combinado por WhatsApp e de cabeça.


## Bloco 2 — Primeiro uso (Fase 2): o que aparece na tela, nesta ordem

Alguém te mandou o link pelo WhatsApp dizendo "é um site pra anotar teus gastos, de graça". Você toca no link. Abaixo está, tela por tela, exatamente o que aparece (textos entre aspas são os do site). Ninguém está do seu lado para ajudar. Você só sabe o que está escrito na tela.

**Tela 1 — ao abrir (no celular)**
- No topo, à esquerda, um ícone pequeno de três risquinhos/painel (é o menu, mas não está escrito "menu"). À direita, dois botões: um com "A" para letra grande e um de sol/lua para tema claro/escuro.
- Às vezes aparece uma faixa amarela: "Você ainda não salvou uma cópia dos seus dados..." (só aparece se já tiver dados; no primeiro uso não aparece).
- Abaixo, os botões: **"Adicionar Orçamento"**, **"Gerenciar Categorias"** e **"Exportar / Importar"**.
- No meio da tela, um quadro com um desenho de carteira: **"Nenhum orçamento cadastrado"** — "Crie seu primeiro orçamento para começar a controlar suas finanças." — e um botão **"Adicionar Orçamento"**.
- Nada na tela diz que existe uma outra parte chamada "Negócio" (ela só aparece se você abrir o menu do ícone no topo). Não tem tutorial, vídeo nem exemplo.

**Tela 2 — ao tocar em "Adicionar Orçamento"**
- Título "Novo orçamento" com um pequeno ícone (i). Se você encostar o dedo no (i), no celular quase sempre não acontece nada; no computador, passando o mouse, aparece: "1. Informe um nome identificador, como 'Jan-2026'. 2. Informe o valor total do orçamento do período. 3. Sugestão inicial: 50% Essencial, 20% Reserva e 30% Lazer (mude como quiser). 4. Ative 'Personalizar categorias' para escolher quais usar. 5. A soma dos percentuais deve ser 100%."
- Dois campos em branco: **"Nome do orçamento"** e **"Valor"**. Não tem exemplo escrito dentro deles.
- Um botão de ligar/desligar: **"Personalizar categorias"**. Se ligar, aparecem caixinhas "Essencial", "Reserva", "Lazer" e outras, cada uma com um número de porcentagem; se a soma não der 100, aparece em vermelho "A soma dos percentuais deve ser 100%".
- Botões **"Salvar"** e **"Cancelar"**.
- Se você tocar em "Salvar" com o nome ou o valor em branco, **nada acontece e nenhuma mensagem aparece**.

**Tela 3 — depois de salvar**
- O site volta para a lista. Agora aparece um cartão com o nome que você deu, o valor, barras coloridas por categoria e os botões **"Ver despesas"**, e três ícones pequenos sem texto (editar, copiar, apagar).

**Tela 4 — ao tocar em "Ver despesas"**
- Título com o nome do orçamento e "Despesas do orçamento".
- Botões **"Adicionar Despesa"**, **"Importar extrato (CSV)"** e **"Voltar"**.
- Uma linha de **lançamento rápido** com o texto apagado "Ex.: mercado 52,30", uma caixinha para escolher a categoria (Essencial, Reserva, Lazer), um ícone de microfone e o botão **"Lançar"**. Se der certo, fica lançado como pago, com a data de hoje. Pelo microfone, o site escreve o que ouviu e mostra: 'Ouvi: "...". Confira e toque em Lançar.'
- Abaixo, o painel "Contas a pagar" e as categorias com barras de progresso.
- "Adicionar Despesa" abre um formulário com descrição, valor, data, "Selecione uma categoria", status (Pendente / Pago / Cancelado) e a caixa "Conta fixa (repete todo mês)".

**Se você abrir o menu (ícone do topo)**
- Aparecem "Orçamentos", "Negócio" e "Sobre e privacidade". Em "Negócio", a primeira tela diz "Nenhum período cadastrado — Crie seu primeiro período para acompanhar receitas e despesas." com o botão "Adicionar Período".

## Bloco 3 — Pontos fracos conhecidos do primeiro uso (Fase 3)

Conferidos no código em 2026-11-20.

1. **Não tem nenhum passo a passo, vídeo ou exemplo pronto.** A pessoa começa com a tela vazia.
2. **"Orçamento" é a primeira palavra que aparece.** O site não explica que "orçamento" é "o dinheiro do mês".
3. **Salvar com nome ou valor em branco não faz nada e não avisa.** A pessoa não sabe se travou.
4. **A explicação do formulário fica escondida num ícone (i)** que no celular quase nunca abre.
5. **Depois de criar o orçamento, o site volta para a lista.** Para lançar um gasto, é preciso tocar em "Ver despesas".
6. **O lançamento rápido só aparece dentro do orçamento**, não na primeira tela.
7. **A parte "Negócio" fica escondida no menu** do ícone do topo, que não tem nome escrito.
8. **Palavras técnicas na primeira tela:** "Gerenciar Categorias", "Exportar / Importar" (com "Exportar JSON", "Exportar CSV"), "Importar extrato (CSV)".
9. **A regra 50/20/30 (Essencial/Reserva/Lazer) vem pronta** e a soma tem de dar 100% se a pessoa mexer.
10. **Os ícones de editar, copiar e apagar não têm texto.**
11. **O microfone depende do navegador e da internet**; em alguns celulares não aparece.
12. Continuam valendo os pontos já conhecidos: dados só no aparelho, precisa de internet, sem aviso no celular, sem conta.
