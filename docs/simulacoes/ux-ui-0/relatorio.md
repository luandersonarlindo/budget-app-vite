# Rodada 0 — linha de base de UX/UI (2026-12-17)

**Versão:** `simulacoes-usuarios` em `452e67b`, no Docker local (`localhost:5173`), modo "exemplo" (dados de mentira).
**Capturas:** `antes/` — 11 telas da casa, do negócio e do "Sobre" em 5 combinações (390 e 360 px, claro e escuro, letra Normal e Maior). Scripts em `scripts/`.
**Quem mediu:** `playwright-cli` (capturas e medidas no navegador real), `impeccable detect`, `scripts/contraste.mjs` e uma leitura heurística minha com o rubric do `impeccable critique`. Ainda **não houve simulação com especialistas** nesta rodada: ela só fixa o que as skills e as medidas já enxergam.

## Medidas (objetivas)

| Checagem | Resultado |
|---|---|
| Contraste 4,5:1, claro e escuro (`contraste.mjs`) | passa |
| `impeccable detect` em `src/components`, `App.jsx`, `index.css` | 0 achados |
| Rolagem horizontal, 15 telas × 5 combinações | nenhuma |
| Alvo de toque ≥ 44 px com letra **Maior** (390 e 360) | todos passam |
| Alvo de toque ≥ 44 px com letra **Normal** | **falha** (abaixo; **corrigido na rodada 1**: ver nota) |

**Alvos abaixo de 44 px com letra Normal (390 px):** botão "Menu" 85×40; botão da letra 107×40; "Ver todos os meses/períodos" 40; "Opções" de cada linha 102×40 (9 linhas num mês); "Onde anotar" e os seletores de tipo 36. A regra do `DESIGN.md` é 44 px; só a letra Maior (rem maior) a cumpre por acaso. Os botões do aviso de exemplo (40) só existem no modo exemplo e não contam.

> **Correção (2026-12-17, rodada 1):** a medida acima foi feita com ponteiro de mouse. Com toque (`pointer: coarse`, emulando celular) as **abas já têm 44 px** (`pointer-coarse:h-11` em `ui/tabs.tsx`); o achado A1 sobre abas estava errado. Seguem valendo, com toque: Menu 40, botão da letra 40, "Ver todos os meses" 40 (corrigido na rodada 1), "Opções" por linha 40 e seletores 36. A medida certa está em `scripts/medida-toque.js`.

## Leitura heurística provisória (impeccable, modo Operate)

Telas do mês da casa e do período do negócio, 390 px, letra Normal. **29/40**, a confirmar pelo `critique` completo na rodada 1.

| # | Heurística | Nota | Observação |
|---|---|---|---|
| 1 | Estado do sistema | 3 | Palavras fixas (Paga, Falta pagar, Vencida), barras e a nota |
| 2 | Linguagem do mundo real | 3 | Notas e moedas, "Sobra depois de pagar tudo"; "Detalhes do lucro" e "Onde anotar" pedem leitura |
| 3 | Controle do usuário | 3 | Voltar à lista e "Pular" existem |
| 4 | Consistência | 3 | Mês e período seguem a mesma ordem; o tamanho dos alvos não |
| 5 | Prevenção de erro | 3 | Sem prova ainda (rodada 7) |
| 6 | Reconhecimento | 3 | Rótulos visíveis; ícones sempre com texto |
| 7 | Flexibilidade | 3 | Anotar rápido, voz, "Mais" |
| 8 | Estética e minimalismo | **2** | O mês tem ~3 telas de altura (2.680 px) |
| 9 | Recuperação de erro | 3 | Sem prova ainda (rodada 7) |
| 10 | Ajuda | 3 | "Sobre" completo, mas longo |

## Achados para as próximas rodadas

Cada um é uma hipótese; vira decisão só quando uma skill confirmar na rodada.

| # | Achado | Evidência | Rodada | Regra que o sustenta |
|---|---|---|---|---|
| A1 | Alvos de 36 a 40 px com letra Normal (Menu, letra, "Opções", abas, "Ver todos…") | medida em 4 combinações Normal | 5 (Menu, abas) e 3 (Opções) | DESIGN.md: 44 px; RNF de acessibilidade |
| A2 | O mês acumula: aviso, nota, faixa, "Falta pagar", "Quanto você gastou nesses dias?", anotar, detalhes, "Para onde foi", abas, lista | `06-casa-mes-gastos`, 2.680 px | 1 | impeccable `distill`/`layout`; rubric (>4 blocos na primeira tela, heurística 8 = 2) |
| A3 | A ordem do mês (nota → "Falta pagar" → pergunta dos dias → anotar) difere da ordem escrita no DESIGN.md (nota → anotar → detalhes → abas) | idem | 1 e 2 | DESIGN.md "No mês e no período, a ordem é a mesma" |
| A4 | No negócio, dois botões de detalhes empilhados mais o cartão "Fechar o dia" com dois botões antes das vendas | `12-negocio-periodo` | 4 | rubric: ≤4 ações visíveis por decisão |
| A5 | Vermelho do "Gastei" na barra do negócio e "1 conta vencida" em vermelho na lista: conferir se o vermelho está reservado a "venceu/prejuízo" | `13-negocio-aba-detalhes` | 3 e 4 | DESIGN.md: vermelho só quando venceu |

Não achados (para não repetir): contraste, rolagem lateral, 360 px com letra Maior e o tema escuro estão bons.

## Limites desta linha de base

- **Conta, PIN, cópia, compartilhamento e "Minha conta" não foram capturados:** o modo exemplo não tem conta. A rodada 6 precisa de um acesso logado no Docker local.
- Estados de erro, vazio e offline não foram capturados (rodada 7).
- A leitura heurística é minha, em uma só passada. Os números servem para comparar antes e depois, não como veredito.
- O modo exemplo coloca um aviso de ~160 px no topo de todas as telas; o app real não tem. O 2.680 px do mês seria ~2.520 px.

## Trava de escopo

`git diff --stat 452e67b -- src/components/showcase src/components/auth/LoginPage.jsx src/components/auth/AuthForms.jsx src/components/auth/AuthGate.jsx` — vazio. Nenhum arquivo de `src/` foi alterado nesta rodada.
