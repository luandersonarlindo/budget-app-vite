# Teste de contraste das cores [fase A, RNF-02]

2026-11-27 · ferramenta: [Adobe Color Contrast Analyzer](https://color.adobe.com/create/color-contrast-analyzer) · critério: WCAG 2.1 AA para texto normal (**4,5:1**)

> **Atualização (2026-11-28):** as cores fixas do Tailwind saíram do app. Agora tudo usa tokens (`--success`, `--warning`, `--destructive`, `--destaque`, `--viz-*`), medidos por `npm run contrast` (78 pares, todos com 4,5:1 ou mais nos dois temas). O botão vermelho sólido virou tingido. Veja `docs/DESIGN.md`. A tabela abaixo registra o teste original.

## Como foi feito

1. As cores do tema (`src/index.css`, em OKLCH) e as cores fixas do Tailwind usadas em textos (`text-red-500`, `text-emerald-600` etc.) foram convertidas para hexadecimal.
2. Foram montados 43 pares texto/fundo que aparecem nas telas: 25 no tema claro (L) e 18 no tema escuro (D). Fundos com transparência (faixas de aviso, botão vermelho no escuro) foram misturados com o fundo de baixo antes da conversão.
3. Cada par foi digitado no analisador da Adobe. Todos os 43 resultados da Adobe bateram com o cálculo local (diferença menor que 0,01).
4. O par L08/D08 (texto do menu) tem as mesmas cores de L01/D02 e foi conferido junto.

## Resultado

**38 de 43 aprovados de primeira.** Os 5 reprovados eram todos do tema claro e vinham de cores fixas do Tailwind, não do tema. Cada um foi trocado pelo tom mais escuro da mesma família (mesma cor, mais legível), mantendo um tom claro no tema escuro (`dark:`). Os pares novos também foram conferidos na Adobe.

| Par | Onde aparece | Texto | Fundo | Contraste | Situação | Depois do ajuste |
|---|---|---|---|---|---|---|
| L01 | Texto principal / fundo | `#09090B` | `#FAFAFB` | 19,07:1 | aprovado |  |
| L02 | Texto principal / cartão | `#09090B` | `#FFFFFF` | 19,90:1 | aprovado |  |
| L03 | Texto secundário / fundo | `#4C4C56` | `#FAFAFB` | 8,13:1 | aprovado |  |
| L04 | Texto secundário / cartão | `#4C4C56` | `#FFFFFF` | 8,48:1 | aprovado |  |
| L05 | Texto secundário / fundo cinza (muted) | `#4C4C56` | `#F4F4F6` | 7,72:1 | aprovado |  |
| L06 | Botão verde: texto / fundo | `#FFFFFF` | `#007F49` | 5,08:1 | aprovado |  |
| L07 | Menu ativo / item verde claro | `#005130` | `#DCF1E6` | 8,00:1 | aprovado |  |
| L08 | Texto do menu / fundo do menu | `#09090B` | `#F4F4F6` | 18,11:1 | aprovado |  |
| L09 | "Apagar" (texto vermelho) / cartão | `#E7000B` | `#FFFFFF` | 4,77:1 | aprovado |  |
| L10 | Botão vermelho: branco / vermelho | `#FFFFFF` | `#E7000B` | 4,77:1 | aprovado |  |
| L11 | Texto verde (primary) / cartão | `#007F49` | `#FFFFFF` | 5,08:1 | aprovado |  |
| L12 | Erro red-600 / cartão | `#E7000B` | `#FFFFFF` | 4,77:1 | aprovado |  |
| L13 | Erro de campo red-700 / cartão | `#C10007` | `#FFFFFF` | 6,42:1 | aprovado |  |
| L14 | Valor red-500 / cartão | `#FB2C36` | `#FFFFFF` | 3,81:1 | reprovado | trocado por red-600 #E7000B: **4,77** |
| L15 | Confirmação emerald-600 / cartão | `#009966` | `#FFFFFF` | 3,65:1 | reprovado | trocado por emerald-700 #007A55: **5,36** |
| L16 | Confirmação emerald-700 / cartão | `#007A55` | `#FFFFFF` | 5,36:1 | aprovado |  |
| L17 | Aviso yellow-600 / cartão | `#D08700` | `#FFFFFF` | 2,94:1 | reprovado | trocado por yellow-700 #A65F00: **4,93** |
| L18 | Status Pago: green-700 / green-50 | `#008236` | `#F0FDF4` | 4,72:1 | aprovado |  |
| L19 | Status Pendente: yellow-700 / yellow-50 | `#A65F00` | `#FEFCE8` | 4,77:1 | aprovado |  |
| L20 | Status Cancelado: orange-700 / orange-50 | `#CA3500` | `#FFF7ED` | 4,92:1 | aprovado |  |
| L21 | Texto blue-500 / cartão | `#2B7FFF` | `#FFFFFF` | 3,76:1 | reprovado | trocado por blue-600 #155DFC: **5,03 (sobre o fundo da dica, #FAFAFB)** |
| L22 | Texto orange-500 / cartão | `#FF6900` | `#FFFFFF` | 2,89:1 | reprovado | trocado por orange-700 #CA3500: **5,01 (sobre o fundo da dica, #FAFAFB)** |
| L23 | Aviso iPhone: sky-700 / sky-600 10% sobre fundo | `#0069A8` | `#E1EEF7` | 4,96:1 | aprovado |  |
| L24 | Aviso de cópia: texto / yellow-500 10% sobre fundo | `#09090B` | `#F9F3E2` | 17,95:1 | aprovado |  |
| L25 | Mês novo: texto / emerald-600 10% sobre fundo | `#09090B` | `#E1F0EC` | 16,94:1 | aprovado |  |
| D01 | Texto principal / fundo | `#FAFAFB` | `#09090B` | 19,07:1 | aprovado |  |
| D02 | Texto principal / cartão | `#FAFAFB` | `#111114` | 18,07:1 | aprovado |  |
| D03 | Texto secundário / fundo | `#C3C3CE` | `#09090B` | 11,39:1 | aprovado |  |
| D04 | Texto secundário / cartão | `#C3C3CE` | `#111114` | 10,79:1 | aprovado |  |
| D05 | Texto secundário / fundo cinza (muted) | `#C3C3CE` | `#1C1C20` | 9,72:1 | aprovado |  |
| D06 | Botão verde: texto / fundo | `#09090B` | `#00A63E` | 6,18:1 | aprovado |  |
| D07 | Menu ativo / item verde escuro | `#95DDBA` | `#102118` | 10,64:1 | aprovado |  |
| D08 | Texto do menu / fundo do menu | `#FAFAFB` | `#111114` | 18,07:1 | aprovado |  |
| D09 | "Apagar" (texto vermelho) / cartão | `#FF6467` | `#111114` | 6,53:1 | aprovado |  |
| D10 | Botão vermelho: branco / vermelho 60% sobre cartão | `#FFFFFF` | `#A04346` | 6,20:1 | aprovado |  |
| D11 | Texto verde (primary) / cartão | `#00A63E` | `#111114` | 5,86:1 | aprovado |  |
| D12 | Erro red-400 / cartão | `#FF6467` | `#111114` | 6,53:1 | aprovado |  |
| D13 | Valor red-500 / cartão | `#FB2C36` | `#111114` | 4,95:1 | aprovado |  |
| D14 | Confirmação emerald-400 / cartão | `#00D492` | `#111114` | 9,72:1 | aprovado |  |
| D15 | Aviso yellow-400 / cartão | `#FDC700` | `#111114` | 11,98:1 | aprovado |  |
| D16 | Texto blue-500 / cartão | `#2B7FFF` | `#111114` | 5,01:1 | aprovado |  |
| D17 | Aviso iPhone: sky-400 / sky-600 10% sobre fundo | `#00BCFF` | `#08151F` | 8,47:1 | aprovado |  |
| D18 | Mês novo: texto / emerald-600 10% sobre fundo | `#FAFAFB` | `#081714` | 17,61:1 | aprovado |  |

Pares novos do tema escuro, conferidos na Adobe: `blue-400 #51A2FF` sobre `#09090B` = 7,54:1; `orange-400 #FF8904` sobre `#09090B` = 8,37:1. Os outros tons do escuro (red-400, emerald-400, yellow-400) já estavam na tabela (D12, D14, D15).

## Onde as cores foram trocadas

- `text-red-500` → `text-red-600 dark:text-red-400`: valores negativos e gasto acima de 100% (`BudgetList.jsx`, `PeriodList.jsx`, `PeriodSummary.jsx`).
- `text-emerald-600` → `text-emerald-700 dark:text-emerald-400`: receitas, resultado positivo, percentuais das categorias, "cópia salva" (`PeriodList.jsx`, `PeriodSummary.jsx`, `CategoryManager.jsx`, `BackupActions.jsx`, `BillsPanel.jsx`).
- `text-yellow-600` → `text-yellow-700`: "vencem em até 7 dias", "a receber" e o ícone do aviso de cópia (`BudgetList.jsx`, `PeriodSummary.jsx`, `BackupBanner.jsx`).
- `text-blue-500` → `text-blue-600 dark:text-blue-400` e `text-orange-500` → `text-orange-700 dark:text-orange-400`: dica do gráfico de Pareto (`ParetoChart.jsx`).

## Segunda rodada: mais folga e cores dentro da paleta

Os três tons que passaram perto do limite subiram mais um degrau da escala do Tailwind/shadcn. A cor principal do tema, que tinha a claridade do `emerald-700` mas era mais saturada, passou a ser o `emerald-700` exato. A troca vale para todo o app, no tema claro; o tema escuro não mudou.

| Cor | Antes | Nota | Depois | Nota | Onde aparece |
|---|---|---|---|---|---|
| Vermelho | `red-600` #E7000B | 4,77 | **`red-700` #C10007** | 6,42 (cartão) · 6,16 (fundo) | valores negativos, despesas, erros, contas atrasadas, `--destructive` ("Apagar", botão vermelho: 6,42) |
| Amarelo | `yellow-700` #A65F00 | 4,77–4,93 | **`yellow-800` #894B00** | 6,84 (cartão) · 6,61 (yellow-50) · 6,17 (faixa de aviso) | "vencem em até 7 dias", "a receber", status Pendente, ícone do aviso de cópia |
| Laranja | `orange-700` #CA3500 | 4,92–5,01 | **`orange-800` #9F2D00** | 7,07 (fundo da dica) · 6,94 (orange-50) | dica do Pareto, status Não pago |
| Verde principal | `oklch(0.508 0.154 162.169)` #007F49 | 5,08 | **`emerald-700` #007A55** | 5,36 (botão e texto) · 5,14 (fundo) | `--primary`, `--ring`, `--chart-1`, `--sidebar-primary`, `--sidebar-ring` |

Os 11 pares desta rodada foram digitados no analisador da Adobe em 2026-11-27, e todos bateram com o cálculo local:

| Texto | Fundo | Adobe |
|---|---|---|
| `#C10007` red-700 | `#FFFFFF` cartão | 6,42:1 |
| `#FFFFFF` | `#C10007` botão vermelho | 6,42:1 |
| `#C10007` red-700 | `#FAFAFB` fundo | 6,16:1 |
| `#894B00` yellow-800 | `#FFFFFF` cartão | 6,84:1 |
| `#894B00` yellow-800 | `#FEFCE8` yellow-50 (status Pendente) | 6,61:1 |
| `#894B00` yellow-800 | `#F9F3E2` faixa do aviso de cópia | 6,17:1 |
| `#9F2D00` orange-800 | `#FAFAFB` fundo da dica | 7,07:1 |
| `#9F2D00` orange-800 | `#FFF7ED` orange-50 (status Não pago) | 6,94:1 |
| `#FFFFFF` | `#007A55` botão verde (emerald-700) | 5,36:1 |
| `#007A55` emerald-700 | `#FFFFFF` cartão | 5,36:1 |
| `#007A55` emerald-700 | `#FAFAFB` fundo | 5,14:1 |

## Fora deste teste

- Cores de gráficos, barras de progresso e ícones são elementos gráficos: a regra é 3:1, não 4,5:1, e não foram medidos aqui.
- O teste mede cores, não tamanho de letra nem uso por pessoas com baixa visão. Isso continua na lista do que validar com pessoas reais (`docs/requisitos.md`).
