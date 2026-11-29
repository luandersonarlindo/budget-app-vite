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
| Entradas, receitas | `--viz-entrada` | emerald-700 | emerald-400 |
| Gastos, despesas, linha de 80% | `--viz-saida` | red-700 | red-400 |
| Série única (valor, resultado) | `--viz-serie-1` | #2a6fc9 | #3987e5 |
| Acumulado (Pareto) | `--viz-acumulado` | orange-700 | orange-400 |

No Recharts, use `stroke="var(--viz-saida)"`. No texto do tooltip, use `text-viz-serie-1`. Uma série nova só entra com uma cor que passe no script.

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
2. **Componentes de padrão:**
   - `CabecalhoPagina`: título com faixa verde à esquerda, uma frase e no máximo uma ação.
   - `EstadoVazio` com Amico.
   - `CartaoResumo`.
   - Menu "⋯" por linha (`MenuAcoes`).
   - Formulários em diálogo (`FormDialog`).
   - Toast (Sonner) no lugar das mensagens soltas na tela.
3. **Telas:**
   - Listas em linhas dentro de um bloco, em vez de um cartão por item.
   - No máximo 3 cartões por tela.
   - O Negócio dividido em abas.
