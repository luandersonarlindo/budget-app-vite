# Sistema de design: Budget App

Baseado no sistema do Formandos: shadcn, tokens semânticos e a regra dos 4,5. A diferença é a cor da marca, que aqui é **verde (emerald)**.

## Ideia geral: "A cédula" (desde 2026-12-05)

O dinheiro aparece como a pessoa o conhece, em notas e moedas. O público (PRODUCT.md) conta dinheiro na mão; a tela fala essa língua, e não a de um painel de banco.

- **Fundo:** papel de algodão levemente verde. **Texto:** tinta verde-escura. **Marca:** o verde de uma nota.
- **A nota** (`patterns/Nota.jsx`): o número principal de cada tela, num bloco verde cheio, com numeral largo e pesado e um filete de guilhoché só no canto. **Uma por tela, no máximo:** a sobra do mês (com as notas e moedas embaixo, `utils/cash.js`) e o lucro do período. Quando passa do que entrou ou dá prejuízo, a nota fica vermelho-escura (`tone="falta"`).
- **Filete único:** os blocos se separam por uma borda fina (`border`), nunca por cartão dentro de cartão nem por faixa lateral.
- **Toque de 44 px em tudo** (botão `sm`, seletor, caixa de marcar, X das janelas), conferido com `docs/simulacoes/ux-ui-0/scripts/medida-toque.js`. **Erro junto do campo:** ícone, palavra do que falta e borda vermelha, sem repetir o exemplo da dica. Nas janelas de formulário, **Cancelar e Salvar ficam presos no pé** e só os campos rolam. **Ícone com nome escrito:** o microfone diz "Falar". **Valor nunca corta:** a nota encolhe o numeral e a faixa de três quebra de linha. **Falta pagar:** o que vence depois de 7 dias fica recolhido quando há outras contas; datas sem o ano corrente.
- **Estado com palavra fixa:** Paga, Falta pagar, Vencida. A cor acompanha a palavra, nunca vem sozinha. No app, a palavra vem com ícone (`StateWord`); "Vencida" sai da data. Uma linha de gasto mostra nome, valor e a palavra; só quem falta pagar ganha o botão "Paguei", e o resto (editar, mover, cancelar, apagar) fica em "Opções". A confirmação do "Paguei" fica até o próximo gesto ou até sair da tela, sem prazo. O total "Falta pagar" é amarelo; vermelho só quando alguma conta venceu. Os gastos por tipo ficam num quadro só, uma faixa por tipo, sem repetir o total que já está em "Para onde foi o dinheiro". No mês e no período, a ordem é a mesma: a nota, o anotar rápido, os botões "com detalhes" e as abas. No mês, "Falta pagar" vem entre a nota e o anotar rápido (decisão de 2026-12-05), e o lembrete "Quanto gastou de … a …?" (dias sem anotação) vem depois dos botões "com detalhes", sem fundo tingido e sem botão cheio: o único botão cheio da tela é o "Anotar". As vendas do negócio seguem a mesma linha: "Falta receber" no fiado, com o gesto "Recebi tudo"; "Cobrar no WhatsApp" fica em "Opções". Com a letra grande, o valor e os botões descem para a linha de baixo, sem cobrir a data.
- A direção foi sorteada pela skill impeccable (seed `ae38d6dbadebc04b`) e escolhida pelo responsável; o contrato está em `.impeccable/surfaces/src-app-jsx.md`. Referências de acabamento: Wise e NerdWallet (`awesome-design-md`), sem copiar a identidade de nenhuma.

## Cores

Toda cor do app vem de um token em `src/index.css`. **Não use** utilitários fixos como `text-red-700`, `bg-emerald-600`, `text-white` ou hex no JSX. As únicas exceções são as ilustrações (Amico) e os textos dos e-mails.

| Papel | Token (classe) | Claro | Escuro | Quando usar |
|---|---|---|---|---|
| Fundo (papel) | `bg-background` | verde-papel `oklch(0.968 0.012 145)` | verde-noite `oklch(0.185 0.02 160)` | a página |
| Bloco | `bg-card` | papel claro | um tom acima do fundo | listas, formulários |
| Texto (tinta) | `text-foreground` | verde-tinta `oklch(0.235 0.032 158)` | papel `oklch(0.95 0.014 145)` | texto |
| Ação principal | `bg-primary` + `text-primary-foreground` | verde da nota `oklch(0.47 0.105 160)` + papel | verde claro + verde-noite | botão principal, logo |
| A nota | `nota` (classe) / `--nota` | `oklch(0.43 0.095 160)` | `oklch(0.36 0.075 160)` | o número principal da tela |
| A nota em falta | `--nota-falta` | `oklch(0.46 0.15 27)` | `oklch(0.42 0.13 27)` | passou do que entrou, prejuízo |
| Notas e moedas | `bg-cedula`, `bg-moeda` | papel / dourado | papel / dourado | selos dentro da nota |
| Texto e ícone da marca | `text-destaque` | `oklch(0.4 0.09 160)` | `oklch(0.83 0.11 158)` | links, ícones de item pendente |
| Fundo em destaque | `bg-destaque-suave` + `border-destaque-borda` | verde claro | verde-escuro | avisos neutros, item ativo |
| Deu certo | `text-success`, `bg-success/10` | verde da nota | verde claro | pago, recebido, "salvo". Os botões de ação "Paguei" e "Recebi tudo" são cheios (`variant="success"`, verde da nota com brilho); "Anotar" é cheio e maior (48 px, letra 18 px) |
| Atenção | `text-warning`, `bg-warning/10` | âmbar escuro | âmbar claro | pendente, cópia antiga |
| Erro ou perigo | `text-destructive`, `bg-destructive/10` | vermelho escuro | vermelho claro | vencida, erro, apagar |
| Texto secundário | `text-muted-foreground` | `oklch(0.43 0.03 158)` | `oklch(0.8 0.022 150)` | descrições, dicas |

O escuro foi escolhido pela cena de uso (em casa, à noite, com pouca luz): verde muito escuro, nunca preto puro.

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
| Entradas, vendas, valor positivo | `--viz-entrada` | emerald-700 (#047857) | emerald-600 (#059669) |
| Gastos quando comparados com entradas, valor negativo | `--viz-saida` | #c92a2a | #f04848 (entre o red-500 e o 400) |
| Série única (para onde foi, de onde vem) | `--viz-serie-1` | #2865bf (passa 4,5 sobre o papel) | #3987e5 |
| Acumulado (Pareto) | `--viz-acumulado` | orange-700 | orange-400 |

Os gráficos são barras horizontais feitas à mão (`patterns/BarList.jsx`), sem biblioteca. Voltaram em 2026-12-05, dentro das telas e sem aba própria:
- **Casa:** O total e a barra de cada tipo ficam no cabeçalho do tipo, do maior para o menor (o gráfico "Para onde foi o dinheiro" foi juntado à lista em 2026-12-17). ("Sobra de cada mês", na lista de meses, saiu no mesmo dia, por decisão do responsável.)
- **Negócio:** vendi contra gastei, no resumo do mês; "De onde vem" e "Para onde vai", com barras; e "Lucro de cada mês", na lista.

Regras:
- **Valores escritos:** cada linha tem o nome e o valor escritos. A lista é a tabela, e a barra é o desenho, então nada depende só da cor.
- **Cor:** verde e vermelho só para comparar entrada com saída, ou positivo com negativo. Uma série só usa o azul: vermelho em todo gasto lia como erro.
- **Negativos:** a base vai para o ponto do zero, e a barra negativa cresce para a esquerda.
- **Formato da barra:** 12px de altura, ponta arredondada de 4px e base reta.
- **Escuro:** o par verde e vermelho foi trocado porque falhava no validador da skill `dataviz` (faixa de luz e daltonismo). Rode `validate_palette.js` antes de mudar uma cor de gráfico, além do `contraste.mjs`.

## Tipografia

- **Letra:** Archivo, hospedada no app (`src/assets/fonts`, variável em peso e largura), para funcionar sem internet.
- **Três tamanhos** no app: o título da tela (`h1`, 28 px, classe `titulo`: peso 800 e um pouco largo), o texto (16 px, `text-base`) e o apoio (14 px, `text-sm`). Os números grandes usam a classe `numeral` (peso 800, largura 112%, `tabular-nums`).
- A hierarquia vem do peso antes do tamanho: títulos de bloco em 700 a 800, texto em 400.
- Os números da lista de meses e de meses têm a mesma escala (`numeral text-[min(2.25rem,10vw)]`), para comparar de olho.
- Valores em dinheiro sempre com `tabular-nums`.

## Formas e profundidade

- Canto de 8 px nos blocos (`rounded-lg`) e 6 px nos controles (`rounded-md`); a moeda é redonda e a nota de papel tem canto pequeno (`rounded-sm`).
- Profundidade (decisão do responsável, 2026-12-17; antes era tudo plano): sombra suave com deslocamento, tingida de verde-tinta (`--sombra-*` em `index.css`). O cartão repousa com `shadow-card`; o cartão do anotar rápido sobe com `shadow-raise`; a nota tem sombra verde mais funda; o botão cheio (`default`) tem brilho verde e sobe 1 px ao passar o ponteiro. Nada de sombra dura, de halo sem deslocamento nem de sombra dentro de sombra (cartão dentro de cartão continua proibido). Na lista de meses, "Novo mês" (grande) e "Abrir o mês" são botões cheios (decisão do responsável, 2026-12-17).
- Botões em 16 px e semibold, 44 px de altura; ao apertar, descem 1 px.
- Campos com 44 px de altura e borda visível (`--input`, 3:1 sobre o bloco).

## Vitrine (/)

Refeita em 2026-12-05 com a taste-skill, no mesmo mundo do app. Uma seção por tela: herói (a janela do mês com a nota, cortada pela moldura, e o cartão que anota "mercado 52,30"), o mês, o negócio (faixa na cor da nota, com a fila de ofícios que para no botão), contas e parcelas (ilustração Amico), perguntas e o fechamento com rodapé escuro (`--rodape`). As seções têm a altura do conteúdo (sem tela inteira vazia); com a letra Maior, o topo perde as âncoras; no celular perde também o ícone (o nome "Budget App" fica), o botão "Tela escura" desce para o herói e o herói cresce com o texto. Sem sombra: as janelas do app têm só borda. Sem degradê, sem emoji, sem número inventado; as janelas do app são HTML com dados de exemplo. O Anime.js saiu: a entrada do herói e o cartão são CSS e param com "menos movimento".

## Próximas etapas (plano de aproximação com o Formandos)

1. ✅ **Base visual:** tokens de estado e destaque, nenhuma cor fixa no app, contraste medido nos dois temas e este documento.
2. ✅ **Componentes de padrão** (`src/components/patterns/`):
   - `PageHeader`: título pesado (classe `titulo`; a faixa verde lateral saiu em 2026-12-05), uma frase e no máximo uma ação. Está no Início, no Dinheiro de casa, no mês, no Negócio, em "Minha conta" e em "Sobre".
   - `EmptyState`, com ilustração Amico opcional; o crédito ao Storyset fica numa linha só, no fim de Sobre e privacidade (sem legenda sob a imagem).
   - ~~`SummaryCard`~~: saiu em 2026-12-05. O mês mostra um número só ("Sobra depois de pagar tudo"), e cartão dentro de cartão não entra.
   - `RowActions`: o botão "⋯ Opções", com a palavra escrita, porque o ícone sozinho não era reconhecido (RF-05). Editar, Mover e Copiar ficam dentro do menu, e Apagar vai por último. Está nos gastos, nas vendas e nos cartões de mês e de mês.
   - `FormDialog`: formulário num diálogo, com "Cancelar" e o envio à direita; o Enter envia. O diálogo de copiar o mês ou o mês já usa.
   - Toast (Sonner, `ui/sonner.jsx`): confirmações curtas (PIN, avisos, fechar o dia, importar, aparelhos, nome). Erros e instruções longas, como a cópia com senha e os e-mails de login, ficam na tela. O "✓ Anotado" do "Anotar um gasto" (antes "Lançamento rápido") também fica na tela, ao lado do campo, como pede o RF-02.
3. ✅ **Telas:**
   - Os formulários (gasto, venda, gasto do negócio, mês, mês, tipo de gasto e importar extrato) abrem num diálogo (`patterns/ScreenDialog.jsx`) por cima da tela de onde vieram. "Cancelar" fica contornado e à esquerda, "Salvar" à direita, e o Esc cancela.
   - Abas no modelo do Formandos (`ui/tabs.tsx`, pílulas que rolam no celular):
     - no mês: "Gastos" (cada tipo recolhido em "Ver os N gastos") e "Parcelas" (só se houver parcela); as contas que faltam pagar ficam fora das abas, no bloco "Falta pagar" logo abaixo da faixa, com "Paguei" e "Desfazer";
     - na lista do Negócio: "Mêss", "Quem me deve (n)" e "Gráficos";
     - no mês: "Vendas e gastos", "Detalhes do lucro" (a nota do lucro fica acima das abas).
   - Os gastos de cada tipo são linhas num bloco só (`divide-y`), com o status visível e o resto em "Opções". As vendas e os gastos do negócio também.
   - O Relatório do ano e os Tipos de gasto usam o `PageHeader`, com "Ver todos os…" acima do título.

As abas guardam a escolha só enquanto a tela está aberta. Diferente do Formandos, o app não usa o endereço para as telas (ver `src/utils/route.js`), então recarregar a página volta à primeira aba.

## Navegação (2026-12-18)
- **Celular (menos de 768 px):** barra inferior fixa (`patterns/BottomNav.jsx`) com as telas à vista: Início, Casa, Negócio, Conta (só com conta) e Sobre. Cada item tem ícone e palavra escrita; a tela de agora fica marcada com `aria-current`, fundo de destaque e letra mais pesada, nunca só a cor. Altura de 56 px por item, `<nav aria-label="Telas do app">` e margem da área segura do iOS. O topo ficou só com a marca e o botão "Letra: Normal".
- **Desktop:** lista lateral, agora dentro do mesmo `<nav>`; o botão "Menu" só recolhe a lista.
- **"Tela escura" no celular** mora em "Sobre e privacidade" (a gaveta que a guardava saiu); no desktop continua no rodapé da lista lateral.
- As mensagens curtas (toasts) sobem acima da barra (`mobileOffset`) e o conteúdo tem folga embaixo (`pb-24`).
- Origem: `critique` de 2026-12-18 (barra inferior visível de 3 a 5 itens, apoiada pelo NN/g e pelo Wise, que usa 4).
- **Tela do mês, ordem nova:** a nota, a faixa Entrou/Já paguei, o "Anotar" rápido, um só botão "Mais" (anotar com detalhes, trazer extrato, mandar no WhatsApp), "Falta pagar", o lembrete dos dias sem anotar (recolhido em uma linha até tocar em "Anotar o total") e as abas. Isso inverte a ordem de 2026-12-05, que punha "Falta pagar" antes do "Anotar".
- **Lista de meses da casa:** o número da sobra fica verde quando é positivo (igual ao lucro do negócio) e vermelho quando passa.
- **Aviso do modo exemplo:** duas linhas curtas e os dois botões.
- **Sobre e privacidade:** 5 cartões (cópia, golpes com "Ler mais", "Neste celular" com tela clara/escura no celular, PIN e avisos, "Quem responde" com o responsável pelos dados, e "Recursos em teste").

## Regras aprendidas nas simulações de UX/UI (rodadas 6 e 7)
- Título de cartão com ícone: ícone alinhado ao topo (`items-start`, `shrink-0`), nunca centralizado quando o título pode quebrar.
- Texto longo e sem espaço (e-mail, nome do mês) vai numa linha própria e quebra em qualquer ponto (`[overflow-wrap:anywhere]`); grade de cartões usa `minmax(0,1fr)` para o conteúdo não alargar a página.
- Número grande que pode ter 8+ dígitos diminui a letra pelo tamanho do texto (como `Nota`); título de página com nome longo (>28 letras) usa tamanho menor.
- Tela de bloqueio (PIN) sempre diz o que fazer se a pessoa esquecer.

## Navegação: Casa, Negócio e Perfil (2026-12-18, decisão do usuário)
- A tela Início saiu; o app abre na lista de meses da casa (ou no último módulo usado). "Conta" e "Sobre" viraram o **Perfil**.
- Barra inferior (celular) e lista lateral (desktop): Casa, Negócio, Perfil. O Perfil é uma lista de linhas (ícone, título, frase, seta): Minha conta (só com conta), Dinheiro de casa, Meu negócio (planilha de cada um), Neste celular (tela clara/escura, PIN, avisos), Sobre e privacidade. Cada linha abre a sua parte, com "Voltar ao perfil".
- Quem pede "conta" ou "sobre" (avisos de proteção, convite, link do e-mail, `?tela=sobre`) cai no Perfil, na parte certa. O módulo salvo `home` vira a casa; `account` e `about` viram Perfil.
- Quem chega ao endereço novo sem dados vê, recolhido acima da lista de meses, "Já tenho uma cópia ou usava outro endereço" (antes na tela Início).
