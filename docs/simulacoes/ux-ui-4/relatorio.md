# Relatório — rodada 4: negócio (venda, fiado, lucro)

Base: `ux-ui-4/antes/` (32 capturas). Depois: `ux-ui-4/depois/`. Decisões em `arbitragem.md`.

## Arquivos
`forms/IncomeForm.jsx`, `ExpenseForm.jsx` (pé da janela quebra de linha), `CloseDayCard.jsx`, `business/PeriodDetailScreen.jsx`, `business/PeriodListScreen.jsx`, `ReceivableActions.jsx`, `ReceivablesPanel.jsx`, `PeriodSummary.jsx`, `utils/businessMath.js` (textos).

## Verificações
- eslint limpo; vitest 200 passaram | 21 ignorados; `impeccable detect` → `[]`; `contraste.mjs` ok.
- Alvos de toque menores que 44 px em 8 estados × 4 combinações: só a caixa de marcar "fiado" (20 px visível, área de toque de 44 px por `after:-inset-3`).
- Janela "Adicionar venda" a 360 px, letra Maior: Salvar visível (y=631 em tela de 740); janela com a largura da tela (310 px).
- Vitrine e login: diff vazio.
