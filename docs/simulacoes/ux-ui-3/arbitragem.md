# Arbitragem — rodada 3 (contas, parcelas e estados)

Ordem de autoridade: decisões do responsável (PRODUCT/DESIGN, app enxuto) > skills (impeccable) > simulação. Oito especialistas (sonnet) leram `antes/`; as alegações foram conferidas no código e no navegador.

## Feito
| Achado (quem) | Decisão | O que mudou |
|---|---|---|
| Valor cortado: "R$ 15.033,0" na faixa e "14.458,8" na nota (6 de 8, grav. 3–4) | Aceito — a nota nunca pode cortar número | Faixa Entrou/Já paguei/Falta pagar: coluna `min-w-fit` (quebra para a linha de baixo em vez de cortar). Nota: numeral encolhe conforme o tamanho do valor. |
| "Falta pagar" com 12 contas empurra o anotar rápido (6 de 8) | Aceito, sem função nova (recolher já existe nas listas por tipo) | "Mais para frente (N)" fica recolhido quando há vencidas ou da semana e mais de 2 depois. |
| "Ver os 13 gastos (2 pagas, 8 faltam pagar, 3 vencidas)" em 3 linhas (4) | Aceito | Resumo só com o que pede atenção: "Ver os 13 gastos · 3 vencidas · 8 faltam pagar". Singular/plural certo. |
| Data com ano em 8 linhas seguidas (writer, 2) | Aceito | "Venceu 13/12"; o ano só aparece na virada ("02/01/2027"). |
| "Marcar como falta pagar" torto e é o desfazer escondido (3) | Aceito | "Voltar para falta pagar"; "Mover para outro tipo". |
| "Nenhum gasto ainda em: Guardar." parece erro, único tracejado (4) | Aceito | "Nada anotado ainda em Guardar." sem caixa tracejada. |
| Parcelas: título mistura assuntos, subtítulo sem verbo (4) | Aceito | "Ainda falta pagar R$ 1.260,00 em parcelas" / "Sem contar a parcela deste mês." |
| "Anotar" cortado a 360 px com letra Maior (4) | Aceito | Linha Falar/Anotar quebra; Anotar tem largura mínima. |

## Rejeitado (conferido)
- "Paguei sem nome para leitor de tela": já tem `aria-label="Paguei: {conta}"`.
- "Sem aria-live na confirmação": existe `role="status" aria-live="polite"`.
- "Vencida só pela cor": a linha diz "Venceu" por escrito e o título tem ícone; a palavra fixa "Vencida" está nas listas por tipo.
- Trocar "Passou do que entrou" por "Falta dinheiro", tirar vermelho do valor: mexe em texto/regra decididos (vermelho só com vencida, DESIGN.md).
- Subir tinta do "Paguei" no escuro: contraste medido passa (`contraste.mjs`).
- Mudar "Falta pagar" para "A pagar": palavra fixa do DESIGN.md.

## Para o usuário decidir
1. **Mesma conta em dois lugares** (7 de 8 pediram): "Falta pagar" no alto e de novo, com outro "Paguei", dentro da lista do tipo. Sugestão unânime: tirar o "Paguei" da lista por tipo (fica a palavra de estado e "Opções"). Mexe num fluxo que você decidiu em 2026-12-05, por isso não foi feito.
2. Confirmação do "Paguei" dizer o efeito ("Falta pagar agora R$ 99,90") e o valor.
3. Linha da confirmação manter a altura para a lista não "pular" (risco de tocar na conta errada).
4. Nome da faixa "Mais para frente" → "Depois de 7 dias" / "Vencem depois".
5. Menu "Opções" abrir sem cobrir a própria linha (comportamento do componente de menu).
6. Letra Maior: linha de gasto em coluna ocupa muita tela (valor ao lado do nome?).
