# Sistema de design: Budget App

Baseado no sistema do Formandos: shadcn, tokens semânticos e a regra dos 4,5. A diferença é a cor da marca, que aqui é **verde (emerald)**.

## Ideia geral

Um caderno de contas claro e calmo. A tela registra; não enfeita. A cor verde aparece pouco e sempre com sentido: ação principal, item ativo, dinheiro que entrou. Vermelho, âmbar e verde de estado servem para dizer algo (atrasado, atenção, pago), nunca para decorar.

## Cores

Toda cor do app vem de um token em `src/index.css`. **Não use** utilitários fixos como `text-red-700`, `bg-emerald-600`, `text-white` ou hex no JSX. As únicas exceções são as ilustrações (Amico) e os textos dos e-mails.

| Papel | Token (classe) | Claro | Escuro | Quando usar |
|---|---|---|---|---|
| Ação principal | `bg-primary` + `text-primary-foreground` | emerald-700 + branco | green-500 + quase preto | botão principal, logo |
| Texto e ícone da marca | `text-destaque` | emerald-800 | emerald-300 | links, ícones de item pendente, títulos em destaque |
| Fundo em destaque | `bg-destaque-suave` + `border-destaque-borda` | emerald-50 / 200 | emerald-950 / 800 | avisos neutros, item ativo, faixas de instalação |
| Deu certo | `text-success`, `bg-success/10` | emerald-700 | emerald-400 | pago, recebido, "salvo" |
| Atenção | `text-warning`, `bg-warning/10` | amber-800 | amber-400 | pendente, cópia antiga, perto do limite |
| Erro ou perigo | `text-destructive`, `bg-destructive/10` | red-700 | red-400 | atrasado, erro, apagar |
| Texto secundário | `text-muted-foreground` | zinc 0.42 | zinc 0.82 | descrições, dicas |

Regras práticas:
- **Estado sobre fundo tingido:** texto na cor do estado sobre 10% dela (`text-warning bg-warning/10 border-warning/40`). Nunca texto branco sobre âmbar ou verde claro.
- **Botão e selo destrutivos:** são tingidos (`bg-destructive/10 text-destructive`), como no Formandos, e não vermelho sólido com texto branco.
- **Escurecer o fundo de diálogos:** um só valor, `bg-black/40`.

### Regra dos 4,5

Todo par que carrega sentido (texto, ícone, borda sólida, traço de gráfico, anel de foco, selo sobre a própria tinta) mede **4,5:1 ou mais nos dois temas**, mesmo onde a WCAG aceitaria 3:1. Bordas finas decorativas (`--border`, `--destaque-borda`) ficam de fora.

Para conferir, rode `node scripts/contraste.mjs`. O script lê os tokens do `index.css` e mede cada par sobre `background`, `card` e `muted`, e os estados sobre a própria tinta de 10%. Se algum par falhar, ele sai com erro. Rode o script sempre que mexer numa cor.

## Gráficos

| Série | Token | Claro | Escuro |
|---|---|---|---|
| Entradas, vendas, valor positivo | `--viz-entrada` | emerald-700 | emerald-600 (#059669) |
| Gastos quando comparados com entradas, valor negativo | `--viz-saida` | red-700 | #f04848 (entre o red-500 e o 400) |
| Série única (para onde foi, de onde vem) | `--viz-serie-1` | #2a6fc9 | #3987e5 |
| Acumulado (Pareto) | `--viz-acumulado` | orange-700 | orange-400 |

Os gráficos são barras horizontais feitas à mão (`patterns/BarList.jsx`), sem biblioteca. Voltaram em 2026-12-05, dentro das telas e sem aba própria:
- **Casa:** "Para onde foi o dinheiro", no cartão da sobra do mês. ("Sobra de cada mês", na lista de meses, saiu no mesmo dia, por decisão do responsável.)
- **Negócio:** vendi contra gastei, no resumo do período; "De onde vem" e "Para onde vai", com barras; e "Lucro de cada período", na lista.

Regras:
- **Valores escritos:** cada linha tem o nome e o valor escritos. A lista é a tabela, e a barra é o desenho, então nada depende só da cor.
- **Cor:** verde e vermelho só para comparar entrada com saída, ou positivo com negativo. Uma série só usa o azul: vermelho em todo gasto lia como erro.
- **Negativos:** a base vai para o ponto do zero, e a barra negativa cresce para a esquerda.
- **Formato da barra:** 12px de altura, ponta arredondada de 4px e base reta.
- **Escuro:** o par verde e vermelho foi trocado porque falhava no validador da skill `dataviz` (faixa de luz e daltonismo). Rode `validate_palette.js` antes de mudar uma cor de gráfico, além do `contraste.mjs`.

## Tipografia

- Um título por tela (`h1`), em semibold e `tracking-tight`.
- Títulos de cartão em medium.
- Texto corrido em `text-sm`, e dicas em `text-xs` com `muted-foreground`.
- Valores em dinheiro com `tabular-nums`, para os números alinharem.

## Formas e profundidade

- Cartões com 10px de canto (`rounded-xl`), controles com 8px (`rounded-lg`), selos e filtros redondos.
- Tudo plano em repouso; a sombra aparece só ao passar o mouse, em diálogos ou no foco.
- A vitrine é a exceção: lá os cartões sobem ao passar o mouse (`vitrine-cartao`), e o título usa degradê (`vitrine-texto-gradiente`). Essas classes não entram no app.

## Próximas etapas (plano de aproximação com o Formandos)

1. ✅ **Base visual:** tokens de estado e destaque, nenhuma cor fixa no app, contraste medido nos dois temas e este documento.
2. ✅ **Componentes de padrão** (`src/components/patterns/`):
   - `PageHeader`: título com a faixa verde, uma frase e no máximo uma ação. Está no Início, no Dinheiro de casa, no mês, no Negócio, em "Minha conta" e em "Sobre".
   - `EmptyState`, com ilustração Amico opcional; o crédito ao Storyset vai junto da ilustração.
   - ~~`SummaryCard`~~: saiu em 2026-12-05. O mês mostra um número só ("Sobra depois de pagar tudo"), e cartão dentro de cartão não entra.
   - `RowActions`: o botão "⋯ Opções", com a palavra escrita, porque o ícone sozinho não era reconhecido (RF-05). Editar, Mover e Copiar ficam dentro do menu, e Apagar vai por último. Está nos gastos, nas vendas e nos cartões de mês e de período.
   - `FormDialog`: formulário num diálogo, com "Cancelar" e o envio à direita; o Enter envia. O diálogo de copiar o mês ou o período já usa.
   - Toast (Sonner, `ui/sonner.jsx`): confirmações curtas (PIN, avisos, fechar o dia, importar, aparelhos, nome). Erros e instruções longas, como a cópia com senha e os e-mails de login, ficam na tela. O "✓ Anotado" do lançamento rápido também fica na tela, ao lado do campo, como pede o RF-02.
3. ✅ **Telas:**
   - Os formulários (gasto, venda, gasto do negócio, mês, período, tipo de gasto e importar extrato) abrem num diálogo (`patterns/ScreenDialog.jsx`) por cima da tela de onde vieram. "Cancelar" fica contornado e à esquerda, "Salvar" à direita, e o Esc cancela.
   - Abas no modelo do Formandos (`ui/tabs.tsx`, pílulas que rolam no celular):
     - no mês: "Gastos", "Contas e parcelas" (com a contagem de contas vencidas) e "Dividir e lembrar";
     - na lista do Negócio: "Períodos", "Quem me deve (n)" e "Gráficos";
     - no período: "Vendas e gastos", "Resumo e lucro" e "Gráficos".
   - Os gastos de cada tipo são linhas num bloco só (`divide-y`), com o status visível e o resto em "Opções". As vendas e os gastos do negócio também.
   - O Relatório do ano e os Tipos de gasto usam o `PageHeader`, com "Ver todos os…" acima do título.

As abas guardam a escolha só enquanto a tela está aberta. Diferente do Formandos, o app não usa o endereço para as telas (ver `src/utils/route.js`), então recarregar a página volta à primeira aba.
