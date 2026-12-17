# Arbitragem da rodada 1 — o mês da casa

Fonte dos achados: 8 especialistas (`especialistas/*.md`). Quem arbitra: `impeccable` (modo Operate, rubric do critique, `craft-floor`), `docs/DESIGN.md`, `PRODUCT.md`, o código e a medida no navegador. Onde o especialista afirmou um fato sobre a tela, o fato foi conferido no código ou no navegador.

## Convergências (quantos dos 8 apontaram)

| Tema | Quem | Veredito |
|---|---|---|
| Bloco "Quanto você gastou nesses dias?" pesa demais e vem antes de "Anotar" (texto longo, tinta verde, 2º botão verde cheio, "Pular" invisível) | 8 de 8 | **FAZER.** DESIGN.md: "filete único", uma ação principal; rubric: >4 controles por decisão. Vai para depois do anotar rápido, sem tinta, com texto curto e botões de 44 px |
| "Entrou" sublinhado parece link que não leva a nada | 6 de 8 | **FAZER, em parte.** É um controle real (abre "mudar o que entrou"), então a leitura "não é link" está errada; mas 6 se confundiram, o que é sinal. Troca o sublinhado por um lápis (ícone que já existe, nada novo) |
| "Ver os 3 gastos (2 pagas, 1 falta pagar)" quebra e é difícil de ler | 6 de 8 | **RODADA 3** (lista de gastos e estados): mexe no `ExpenseList` e no `StateWord` |
| "Mais" vago, itens com metáfora ("retrato do mês") | 5 de 8 | **NÃO FAZER agora / usuário decide.** "Retrato do mês" é palavra de produto decidida nas simulações; trocar é decisão de marca |
| "Para onde foi o dinheiro" repete a lista por tipo | 3 de 8 | **USUÁRIO DECIDE** (ver seção 3): remover conteúdo vai no sentido do `app-enxuto`, mas o DESIGN.md pediu esse quadro |
| Alvos de toque abaixo de 44 px | medida | **FAZER o que é desta tela** (voltar, seletor). O resto vai para as rodadas 3 e 5 |

## Rejeitados (a skill ou o código discorda do especialista)

| Achado | Quem | Por que não |
|---|---|---|
| "Paguei" não diz qual conta (TalkBack) | acessibilidade | O nome acessível já é "Paguei: Geladeira" (visto no snapshot do navegador) |
| Selos de notas e moedas sem alternativa para leitor de tela | acessibilidade | `Nota.jsx` já tem texto só para leitor ("3 notas de 200 reais") e esconde o visual |
| "Falta pagar" é vermelho mesmo sem conta vencida | 5 de 8 | O código só usa vermelho se `vencidas.length > 0`; senão é âmbar (DESIGN.md: "vermelho só quando alguma conta venceu"). A captura do exemplo tinha 1 vencida |
| Sobra negativa e valor de 6 dígitos: "não vi" | estados | Já existe: título "Passou do que entrou", tom vermelho, sem "por dia"; numeral usa `min(3.5rem, 14vw)`. Falta **ver** na tela: vai para a rodada 7 com dados extremos |
| Trocar "Já paguei" por "Gastei" | UX writer | Significam coisas diferentes: "Já paguei" é só o que foi pago; "gasto" inclui o que falta pagar |
| "Alvos de 44 px estão bons" | acessibilidade, mobile | Medido com toque: Menu, letra, "Ver todos", "Opções" e os seletores têm 36–40 px. Vale a medida |

## Para o usuário decidir

1. **Ordem do mês: "Falta pagar" antes ou depois de "Anotar um gasto"?** Hoje a conta vencida vem logo depois da faixa e o anotar fica abaixo (decisão sua de 2026-12-05, comentada no código). O DESIGN.md ainda diz "nota, anotar rápido, botões, abas". 7 dos 8 especialistas pedem o anotar mais para cima; o de finanças comportamentais pede "Falta pagar" no topo quando houver vencida. Não mexi; só movi o bloco dos dias (que ninguém defendeu no topo).
2. **Juntar "Para onde foi o dinheiro" com a lista por tipo** (a faixa do gráfico abre os gastos do tipo) ou manter os dois.
3. **Nome do tipo "Contas da casa"** (soa como "o que vence"; sugestões: "Casa e moradia") — mexe em dado e texto em vários lugares.
4. **Aviso de que a sobra só soma o que foi anotado** (finanças comportamentais): "Dá R$ 19,62 por dia" pode soar como licença de gastar se há dias sem anotação. É uma frase do produto sobre o número principal.
5. **Tipo que "Anotar um gasto" sugere** (hoje começa em "Contas da casa"): começar no último usado?

## Fica para outras rodadas

- Rodada 2: textos do anotar e da janela de detalhes ("Anotar" no lugar de "Adicionar", "O que foi", "Conta fixa", "Compra parcelada"), teclado numérico, tamanho do seletor do anotar rápido (36 px).
- Rodada 3: rótulo "Ver os N gastos", limite de "Falta pagar", "Opções" de 40 px, vazio "Nenhum gasto ainda em: Guardar.", "Paguei" em letra Maior.
- Rodada 5: botões "Menu" e da letra com 40 px.
- Rodada 7: mês vazio, sobra negativa, 6 dígitos, nome longo.
