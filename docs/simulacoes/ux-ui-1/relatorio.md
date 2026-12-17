# Rodada 1 — o mês da casa (2026-12-17)

**Telas:** o mês aberto (`BudgetDetailView`), o "Mais", a janela "Adicionar gasto", a aba Parcelas. **Fora:** vitrine e login (trava vazia).
**Antes:** `../ux-ui-0/antes/` · **Depois:** `depois/` · **Especialistas:** `especialistas/` (8) · **Veredito:** `arbitragem.md`.

## Como foi
1. Linha de base (rodada 0) e medida com toque.
2. 8 especialistas leram as mesmas 7 capturas, cada um com o seu foco (pesquisa, interação mobile, acessibilidade, texto, UI, finanças comportamentais, estados, idosos). Eles se contradizem; os fatos que afirmaram foram conferidos no código e no navegador.
3. A arbitragem (`arbitragem.md`) aceitou 3 achados, rejeitou 6 (4 por erro de fato do especialista) e deixou 5 para você.

## O que mudou no app (3 arquivos)
| Mudança | Quem pediu | Regra |
|---|---|---|
| "Quanto você gastou nesses dias?" sai do topo: vai para depois do anotar rápido e dos botões "com detalhes" | 8 de 8 | DESIGN.md: uma ação principal por tela, filete único |
| O mesmo bloco perde o fundo verde e o botão cheio; texto de 5 linhas vira "Quanto gastou de 13/12 a 16/12?" + "Sem anotação nesses dias. Pode ser um total aproximado."; "Anotar o total" → "Anotar total"; "Pular" → "Agora não" (44 px, legível); some a linha "Vai entrar como…"; seletor com 44 px; rótulos de 14 px | 8 de 8 | impeccable/craft-floor: cópia que nomeia a ação; 44 px; sem tinta fora da nota |
| "Entrou": sem sublinhado, com um lápis no rótulo (é um controle de verdade, que abre "mudar o que entrou") | 6 de 8 | affordance clara sem função nova |
| "Ver todos os meses" passa de 40 para 44 px | medida | DESIGN.md: 44 px |
| `docs/DESIGN.md` descreve a ordem real do mês | — | o texto estava desatualizado desde 2026-12-05 |

## Antes e depois (medido)
| | Antes | Depois |
|---|---|---|
| Altura do mês, 390 px Normal | 2.680 px | 2.620 px |
| Altura do mês, 390 px Maior | 5.014 px | 4.900 px |
| Botões cheios entre a nota e a lista | 3 ("Paguei" ×2 contam à parte) → "Anotar o total" + "Anotar" | 1 ("Anotar") |
| Alvos < 44 px com toque, no mês | Menu, letra, "Ver todos", "Mercado e comida" (seletor dos dias), "Onde anotar", 9 "Opções" | Menu, letra, "Onde anotar", 9 "Opções" (rodadas 2, 3 e 5) |
| Rolagem lateral (5 combinações) | nenhuma | nenhuma |
| `detect`, contraste, lint, 200 testes | passam | passam |

A tela ficou só **60 px** mais baixa: a rodada tirou peso e tinta, não altura. A altura de verdade (A2) depende das decisões 1 e 2 abaixo.

## Honestidade sobre o método
- 4 dos achados dos especialistas estavam **errados no fato** (nome acessível do "Paguei", leitura do selo de notas, vermelho de "Falta pagar", "não é link"). Se eu tivesse aceitado a simulação sem conferir, teria mexido no que já estava certo. É a regra "a skill decide" funcionando.
- Eu mesmo errei na rodada 0 (alvos das abas) e corrigi no relatório de lá.
- Os 8 especialistas são modelos de linguagem lendo capturas: o que eles dizem sobre "o que a pessoa faria" é **especulação**. As perguntas que só pessoas reais responderiam estão no fim de cada arquivo de `especialistas/`.
- Não houve a rodada de comentários cruzados prevista no plano: a convergência (8 de 8) dispensou, e o custo não compensava. Fica registrado como desvio.
- O tema escuro foi lido por 6 de 8 (dois não abriram a imagem).

## Para você decidir (resumo; detalhe em `arbitragem.md`)
1. "Falta pagar" antes ou depois do "Anotar um gasto" (7 pedem o anotar mais acima; 1 pede a conta vencida no topo).
2. Juntar "Para onde foi o dinheiro" com a lista por tipo.
3. Renomear o tipo "Contas da casa".
4. Avisar que a sobra só soma o que foi anotado.
5. O tipo que o anotar rápido sugere (último usado).
