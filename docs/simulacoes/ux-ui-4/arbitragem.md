# Arbitragem — rodada 4 (negócio: venda, fiado, lucro)

Ordem de autoridade: decisões do responsável (PRODUCT/DESIGN, app enxuto) > skills (impeccable) > simulação. Oito especialistas (sonnet) leram `antes/` (32 capturas, 4 combinações, 8 estados); alegações conferidas no código e no navegador.

## Feito
| Achado (quem) | Decisão | O que mudou |
|---|---|---|
| Janela "Adicionar venda" a 360 px com letra Maior: Cancelar/Salvar fora da tela (4 de 8, grav. 4) | Aceito. Confirmei: Salvar ficava em y=1142 numa tela de 740. | Botões presos no pé (como na janela de gasto da rodada 2). Descobri que o pé de dois botões grandes alargava a janela além da tela: agora quebra de linha (vale também para a janela de gasto). |
| "Fechar o dia" é o maior bloco, com 2 botões, antes da lista (6 de 8) | Aceito em parte: aliviar sem mudar a ordem | Fechado, vira lembrete simples, sem cartão; aberto, volta a ser o formulário. A ordem fica (ver "decidir"). |
| 4 botões parecidos antes da primeira venda; rótulos longos quebram a 360 (5) | Aceito | "Venda com detalhes" e "Gasto com detalhes", lado a lado. |
| Exemplo do campo cortado a 360 Maior (5) | Aceito | "Ex.: vendi bolo 15" (o leitor de frase entende). |
| Quem me deve: três botões iguais, "Recebi tudo" por último; "Cobrar" com o mesmo peso (5) | Aceito | "Recebi tudo" primeiro, com a tinta verde da lista de vendas; "Cobrar" por último. Rótulo falado com o nome da venda. |
| Título repete a aba ("Quem me deve: R$ 54,00") e vão grande (4) | Aceito | "Falta receber: R$ 54,00" (mesma palavra do estado) e espaço menor. |
| "Você é MEI? … DAS, teto, declaração" antes do lucro (6) | Aceito | Texto sem jargão ("guia do mês (DAS) e quanto você ainda pode vender no ano") e a pergunta desce para depois da lista. |
| "O que falta para o lucro ser real" assusta; texto longo (4) | Aceito | "Antes de contar com esse lucro"; "R$ 54,00 ainda não chegou (fiado). Só vira dinheiro quando você receber."; "Tirou dinheiro do negócio para a casa? Anote como "Retirei para casa". Não é gasto." |
| "Ainda a receber (fiado)" ≠ palavra do estado (2) | Aceito | "Falta receber (fiado)". |

## Rejeitado (conferido)
- "Opções" mais leve/sem borda (UI): DESIGN.md decidiu "Opções" com palavra e contorno.
- Trocar "De cada R$ 100 que entraram, sobraram R$ 53,87" por valor arredondado: é a frase que 5 especialistas pediram para não mexer.
- "Retirei para casa" como opção visível: já é uma das três opções do seletor.
- Subir tinta do âmbar/verde no escuro: contraste medido passa; palavra e ícone já levam o estado.
- "Falta receber" sem aria-live (acessibilidade): a confirmação já tem `role="status"`.

## Para o usuário decidir
1. **Fechar o dia** depois das listas de vendas e gastos (6 de 8 pediram), e/ou aparecer só quando há dias sem anotar.
2. **Palavra "período"** → "mês" ("Novo mês", "Abrir o mês", aba "Meses"). Aparece em todo o app e em `docs/requisitos.md`.
3. **Fiado na nota**: uma linha "Já recebi R$ 99; falta receber R$ 54" na nota verde (finanças comportamentais: quem vê R$ 153 acha que tem esse dinheiro). Muda o conteúdo da nota.
4. "Fechar o dia" renomear ("Anotar as vendas do dia") — o verbo é de contador.
5. Abas acima dos botões de anotar (UI): "Vendas e gastos / Detalhes do lucro" logo abaixo da nota.
6. Linha de venda em letra Maior (nome, data, valor, botões empilhados): mesmo ponto da rodada 3.
7. Pergunta para pessoas reais: "fiado", "caderninho" ou "pendura"? "Recebi uma parte" ou "Recebi um pouco"?
