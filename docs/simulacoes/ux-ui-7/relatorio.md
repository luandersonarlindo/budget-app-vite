# Rodada 7 — estados e resiliência

Sem os oito especialistas: o limite de uso estava no fim, então a rodada foi feita por teste direto (skills decidem), não por simulação.

## Testado (360 px, letra Maior, conta de teste local)
- Início, Dinheiro de casa vazio, Meu negócio vazio, offline (`antes/`).
- Mês com nome de 80 letras e valor de R$ 99.999.999,99 (apagado depois).

## Achados e correções
| Achado | Correção |
|---|---|
| Na lista de meses, nome e valor enormes alargavam o cartão e a página rolava para o lado (31 px) | Cabeçalho do cartão em coluna que encolhe (`minmax(0,1fr)`), nome que quebra em qualquer ponto, valor com letra menor quando passa de 12 caracteres |
| Título da página com nome longo ocupava 7 linhas em letra Maior | Título menor quando o nome passa de 28 letras e quebra em qualquer ponto |

Resultado: sem rolagem lateral nas duas telas; o título ficou em 4 linhas.

## Sem mudança (por regra do app enxuto)
- Offline não mostra aviso próprio (o app abre normal); criar aviso seria função nova.

## Para o usuário decidir
1. "Nenhum período ainda" / "Criar o primeiro período" na tela do negócio vazia: trocar por "mês" (junto com a decisão da rodada 4).
2. A tela do negócio vazia usa caixa tracejada; manter ou tirar a caixa.
3. Mostrar um aviso quando estiver sem internet? (função nova)

Verificações: eslint limpo; vitest 200 | 21 ignorados; detector `[]`; contraste 0; vitrine/login sem diff.
