# Relatório — rodada 3: contas, parcelas e estados

Base: `ux-ui-3/antes/` (28 capturas, 4 combinações de tela/tema/letra, 7 estados, inclusive "dados cheios" com 10 contas a mais, nome longo e valor de 5 dígitos). Depois: `ux-ui-3/depois/`. Decisões em `arbitragem.md`.

## Arquivos
`patterns/Nota.jsx`, `budget/BudgetDetailView.jsx` (faixa de três), `budget/BillsPanel.jsx`, `budget/InstallmentsPanel.jsx`, `ExpenseList.jsx`, `QuickAdd.jsx`.

## Verificações
- eslint limpo; vitest 200 passaram | 21 ignorados; `impeccable detect` → `[]`; `contraste.mjs` ok.
- Alvos de toque menores que 44 px nos 7 estados (celular, toque): nenhum.
- Dados cheios: nenhum valor cortado em 390 e 360 (Normal e Maior); sem rolagem lateral (scrollWidth 360 em 360 px, letra Maior).
- Vitrine e login: diff vazio.

## Observações
- A faixa de três, com valor de 5 dígitos, passa o "Falta pagar" para uma segunda linha de largura cheia: aceitável, melhor que cortar.
- Não houve teste com pessoas reais; 6 pontos ficam para o responsável decidir (arbitragem).
