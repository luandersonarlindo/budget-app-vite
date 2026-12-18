# Arbitragem — rodada 5 (navegação, lista de meses, "Mais" e "Opções")

Ordem de autoridade: decisões do responsável (PRODUCT/DESIGN, app enxuto) > skills (impeccable) > simulação. Oito especialistas (sonnet) leram `antes/` (32 capturas, 4 combinações, 8 estados). Alegações conferidas medindo na tela de 360 × 740 com letra Maior.

## Conferido por medida (antes → depois)
| Medida | Antes | Depois |
|---|---|---|
| Lateral, largura (tela 360 px, letra Maior) | 432 px (mais larga que a tela) | 306 px (85%) |
| Menu "Mais", largura | 394 px (cortava "WhatsApp") | 300 px, dentro da tela |
| Menu "Opções do mês", borda | encostava em x=0 | x=8 |
| Itens da lateral (altura) | 32 px | 44 px ou mais |

## Feito
| Achado (quem) | Decisão | O que mudou |
|---|---|---|
| Lateral não cabe a 360 px com letra Maior; sem faixa para tocar fora (5 de 8, grav. 4) | Aceito, confirmado | Largura `min(18rem, 85vw)`: sobra a faixa escurecida para fechar. |
| "Mais" e "Opções" saem da tela (6, grav. 4) | Aceito, confirmado | Todo menu suspenso fica dentro da tela (largura máxima e margem de 8 px). |
| Itens da lateral com 32 px, abaixo dos 44 px do DESIGN.md (3) | Aceito, confirmado | Itens com 44 px mínimo e letra de 16 px. |
| Título "Menu" dentro da lateral repete o botão (3) | Aceito | Saiu. |
| Itens do "Mais" longos (3) | Aceito | "Trazer extrato ou planilha", "Mandar o mês no WhatsApp". |
| "Do app" em seis cartões, sem informação (5) | Aceito | Só o tipo criado pela pessoa leva selo ("Meu"). |
| Textos dos Tipos de gasto: "grupos", "porcentagem sugerida", "do app" (2) | Aceito | "Cada gasto entra em um tipo. Aqui você vê os tipos e cria os seus." / "Estes tipos já vêm prontos e não mudam…" |
| Interruptor pequeno em "Sobre" (2) | Parcial: já tinha área de toque estendida | Área de toque de 46 px. |

## Rejeitado (conferido)
- "Opções" do mês abre sobre o conteúdo/cortado em 360 Maior: a captura de página inteira enganou; medido, o menu estava dentro da tela (só encostava na borda).
- Confirmação ao apagar mês: já existe (`BudgetModule` pede confirmação); não foi vista porque a captura não chegou lá. Tratar na rodada 7 (estados).
- Subir cor do menu no escuro: contraste medido passa.
- Links de texto da página "Sobre" com 15–19 px de altura: são links dentro de parágrafo (exceção da WCAG 2.5.8).
- Barra de baixo no lugar do "Menu" (alcance do polegar): função nova.

## Para o usuário decidir
1. **"A+ Normal"** não diz que é o tamanho da letra (4 especialistas; "Letra: Normal" só aparece em telas largas porque no celular a palavra "Letra:" foi tirada para o topo caber numa linha — decisão anterior).
2. **"Início"** parece "Dinheiro de casa" (3 especialistas): renomear ("Resumo"?) ou trocar o ícone.
3. **"Sobre e privacidade"** guarda cópia, PIN e planilhas; sugerem "Meus dados e segurança" (3). O nome também aparece na vitrine (congelada), por isso não mexi.
4. **Novo mês** pede duas vezes o mesmo mês ("Nome do mês" e "Mês") e fala "Essencial/Reserva/Lazer", que não existem em Tipos de gasto (3).
5. **"Novo mês" e "Abrir o mês"** são dois verdes cheios na mesma tela (3): deixar só um cheio?
6. **Opções do mês**: "Copiar" → "Copiar para o próximo mês"; "Apagar" → "Apagar o mês" (3).
7. Pergunta para pessoas reais: quem quer "guardar meus dados" toca em qual item? Entende "A+ Normal"?
