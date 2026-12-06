---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: ["src/components/budget/BudgetDetailView.jsx","src/components/BusinessModule.jsx"]
---

# Telas do app (Operate)

Escopo: todas as telas de quem já entrou (casa, negócio, conta, sobre, formulários). Modo Operate. A vitrine (`/`) tem roteiro próprio, pela taste-skill.

Público, tarefa e restrições: PRODUCT.md. Verde da marca e ilustrações Amico ficam. 4,5:1 nos dois temas, letra até 175% sem transbordar a 360 px, alvos de 44 px.

## Direction contract

THESIS: o dinheiro aparece como a pessoa o conhece, em notas e moedas. Recusa o painel de banco genérico (saldo, cartão branco, ícone em bolinha).

OWN-WORLD: papel de algodão levemente verde no fundo; tinta verde-escura no texto; a marca é o verde de uma nota. Blocos separados por filete fino, nunca cartão dentro de cartão. O número principal de cada tela é a face de uma nota: bloco verde cheio, numeral largo e pesado, um filete de guilhoché só na borda dele. Letra Archivo (largura expandida e peso 800 nos números, normal no texto). Três tamanhos de letra no app. Estados com palavra fixa: Paga, Falta pagar, Vencida.

STORY: a pessoa abre o mês, vê quanto sobra como se fosse dinheiro na mão, anota o gasto logo abaixo e confere para onde foi. No negócio, o lucro do período é a nota.

FIRST VIEWPORT: (celular 390) barra do app; título do mês; a nota "Quanto sobra depois de pagar tudo" na largura toda, numeral de 56 px, "dá R$ X por dia" e, embaixo, a sobra em notas e moedas; faixa de três colunas com filete (Entrou, Já paguei, Falta pagar); o campo de anotar com o botão "Anotar" (ação principal); "Para onde foi o dinheiro" em barras.

FORM: direção sorteada "A cédula", candidata 6 da minha lista. seed:ae38d6dbadebc04b. Assinatura: a sobra decomposta em notas e moedas do Real. Emprestado: mesma escala entre meses (fólio botânico), filete único (web densa japonesa), hierarquia por peso (horário de bolso), vocabulário fixo de estado (mapa do metrô).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
