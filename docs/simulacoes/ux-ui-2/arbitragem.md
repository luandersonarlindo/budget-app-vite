# Arbitragem da rodada 2 — anotar em segundos

Árbitros: `impeccable` (modo Operate, craft-floor), `docs/DESIGN.md`, `PRODUCT.md` (princípios 2, 3 e 5), o código e a medida no navegador **com toque**. Fatos afirmados pelos especialistas foram conferidos no código.

## Feito (confirmado por skill, DESIGN.md ou medida)

| # | Achado | Quem | Regra | O que mudou |
|---|---|---|---|---|
| 1 | Cancelar/Salvar saem da vista com erro, letra Maior, 360 px ou teclado | 8 de 8 | alvo e tarefa concluível (impeccable/operate); a janela rolava inteira, rodapé junto | `ExpenseForm`: rodapé `sticky` no pé da janela; só os campos rolam |
| 2 | Tipo muda sozinho sem sinal | 5 de 8 | craft-floor: "o que a tela mostra é onde vai cair"; sem texto novo | o seletor ganha fundo e borda de destaque enquanto o tipo é palpite (não escolhido à mão) |
| 3 | Confirmação longa e quebrada | 7 de 8 | craft-floor: glifo unicode no lugar de ícone é recusado; texto que nomeia a ação | "✓" virou ícone; duas linhas: "Anotado: pão · R$ 12,50" e, embaixo, "em Mercado e comida" |
| 4 | Erro do anotar vazio longe do campo e sem sinal no campo | 7 de 8 | DESIGN.md: estado com palavra e ícone; erro junto do campo | mensagem logo abaixo do campo, com ícone; campo com borda vermelha (`aria-invalid`); texto diz o que faltou ("Falta o valor. Ex.: 52,30") |
| 5 | Erro da janela repete o exemplo | 4 de 8 | writer + UI; a dica já traz o exemplo | "Falta dizer o que foi.", "Falta o valor.", "Falta dizer qual parcela é esta e quantas são ao todo."; ícone no `FieldError` (vale para todo o app) |
| 6 | Verbo único e jargão | writer, idosos, pesquisadora | PRODUCT.md: o verbo é "Anotar"; princípio 3 | botão "Anotar com mais detalhes", título "Anotar gasto"; "Conta fixa (repete todo mês)" → "Repete todo mês"; "Data (ou vencimento)" → "Quando foi (ou quando vence)" |
| 7 | Parcelas: regra no fim, "Total" ambíguo | idosos, finanças, pesquisadora | clareza antes do campo | ajuda: "Escreva o valor de uma parcela. As outras vêm sozinhas nos meses seguintes."; rótulos "Esta é a nº" e "Total de parcelas" |
| 8 | Alvos < 44 px | mobile, idosos + medida | DESIGN.md/PRODUCT.md: 44 px | botão `sm`/`lg` de 40 → 44 (vale para o app todo: Menu, Opções, Desfazer…); seletor 36 → 44; caixas de marcar 16 → 20 px com área de 44; X da janela 36 → 44; ajudas de 12 → 14 px |
| 9 | Microfone só ícone | 4 de 8 | PRODUCT.md princípio 3: "ícone com nome escrito" | botão "Falar" (e "Parar" enquanto ouve) |
| 10 | "Valor" parece preenchido | 2 de 8 | tinta de campo vazio | começa vazio com "0,00" como dica |
| 11 | Seletor curto e à esquerda, vazio ao lado | UI, mobile | layout: uma coluna, mesma largura | seletor em largura total no celular |
| 12 | Escuro: ícone do calendário apagado | 5 de 8 | contraste 4,5:1 nos dois temas | ícone invertido no tema escuro |

## Rejeitado ou adiado

| Achado | Por quê |
|---|---|
| "A janela não rola / suspeito" | Rolava, mas com o rodapé dentro da rolagem: corrigido no item 1 |
| "O erro não é lido por leitor de tela" (acessibilidade) | `FieldError` já é `role="alert"` e está ligado ao campo por `aria-describedby`; o erro do anotar agora também |
| Bordas do campo e da caixa "fracas" no escuro | O `contraste.mjs` mede a borda de campo a 3:1 (WCAG 1.4.11) e passa. Subir para 4,5:1 é decisão de sistema, não desta rodada |
| Deixar o exemplo fixo sob o campo | Texto novo na tela; o exemplo já está no campo e vai para o erro |
| Valor antes de "O que foi" na janela | Sem evidência; reordenar campo muda hábito. Fica para teste com pessoas |
| Unificar o molde da janela de gasto e de "O que entrou" | São dois componentes (`ScreenDialog`+`Card` e `FormDialog`); refatorar não é UX desta rodada |
| Lixeira sem palavra ("Tirar") em "O que entrou" | O botão tem nome para leitor de tela e 44 px; o mesmo padrão de ícone sem texto aparece em listas: vai à rodada 3 para decidir junto |
| Manter o último tipo depois de anotar | É a decisão 5 da rodada 1, ainda sua |

## Para o usuário decidir
1. (da rodada 1, ainda aberta) o tipo que o anotar rápido sugere depois de anotar: 5 especialistas estranharam o seletor voltar para "Contas da casa".
2. "Conta fixa" → "Repete todo mês" foi só nesta janela; o termo "conta fixa" aparece em outras telas e em `docs/requisitos.md`. Padronizar no app todo?
3. Mic com texto "Falar" ocupa mais largura; se não gostar, volta a ser só o ícone com o nome para leitor de tela.
