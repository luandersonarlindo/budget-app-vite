# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Pessoas com renda baixa ou variável que querem saber se o dinheiro do mês chega até o fim.
- Idosos e quem lê pouco: precisam de letra grande, palavras do dia a dia e poucos passos.
- O pequeno negócio informal e o MEI (vendedora de bolo, manicure, quem tem uma barraca), que mistura o dinheiro da casa com o do negócio e não sabe se está lucrando.
- O uso é no celular, quase sempre Android simples, às vezes com a internet fraca ou sem internet, e às vezes num celular dividido com outra pessoa da casa.

## Product Purpose

Responder duas perguntas, rápido e sem conta de cabeça:

- **Casa:** quanto entra, quanto gastei, quanto sobra.
- **Negócio:** quanto vendi, quanto gastei, quanto lucrei.

O sucesso é a pessoa anotar um gasto em segundos, bater o olho e entender quanto sobra, e continuar anotando no mês seguinte.

## Positioning

Um caderno de contas no celular para quem nunca usou planilha nem app de banco para se organizar. Casa e negócio no mesmo lugar, separados. Funciona sem conta e sem internet, e a pessoa não perde os dados (cópia com código de recuperação). Não é banco, não move dinheiro e não pede dados bancários.

## Operating Context

- Anotar na hora: no mercado, no fim do dia de vendas, ao pagar uma conta.
- Rever no fim do mês ou do período: sobrou ou faltou, vendi mais do que gastei.
- Contas da casa com vencimento, compras parceladas, fiado no negócio, o DAS do MEI.
- Aplicativo instalável (PWA), em português do Brasil.

## Capabilities and Constraints

- Stack: React com Vite, shadcn/ui e Tailwind v4; API em Hono com Better Auth e Postgres.
- Funciona sem conta (dados no aparelho) e com conta (cópia automática).
- PIN para celular dividido, avisos sem nome nem valor na tela bloqueada.
- Desde 2026-12-05 o app é enxuto: função nova só entra se o responsável decidir, e vai para o "Mais". Os recursos congelados ficam atrás de "Recursos em teste".
- Ainda não foi lançado; só o responsável tem acesso. A produção (`main`) não muda até o lançamento.

## Brand Commitments

- Nome: Budget App. Subtítulo: "Dinheiro da casa e do negócio".
- Voz: frases curtas, verbos do dia a dia ("Anotar", "Quanto sobra", "Vendi", "Gastei"), sem termo de finanças (nada de "receita", "despesa", "fluxo de caixa").
- Não imitar a identidade de outra marca (nome, logo, cor-assinatura).
- Confirmado em 2026-12-05, no redesenho: o **verde** continua a cor da marca, e as **ilustrações Amico** (Storyset) ficam. A ordem e o conteúdo das telas podem mudar.

## Evidence on Hand

- Nenhuma pessoa real testou ainda. As simulações (`docs/simulacoes/`) são especulação, não prova.
- Ilustrações Amico (Storyset), com crédito.
- Não há depoimentos, números de usuários nem clientes: nada disso pode aparecer na vitrine.

## Product Principles

1. Um número leva à resposta: a tela mostra primeiro quanto sobra ou quanto lucrei.
2. Anotar tem de ser mais rápido do que esquecer.
3. Nada depende de ler bem: palavra simples, ícone com nome escrito, cor nunca sozinha.
4. Os dados são da pessoa: funcionam sem conta, sem internet, e voltam num celular novo.
5. Menos é mais: cada coisa na tela ajuda a responder uma das duas perguntas.

## Accessibility & Inclusion

- Contraste de 4,5:1 em tudo que carrega sentido, nos dois temas (`scripts/contraste.mjs`).
- Letra grande até 150% (o 175% saiu em 2026-12-05), sem nada transbordar a 360 px.
- Alvos de toque de 44 px, leitor de tela (TalkBack e VoiceOver), modo escuro escolhido e não invertido.
