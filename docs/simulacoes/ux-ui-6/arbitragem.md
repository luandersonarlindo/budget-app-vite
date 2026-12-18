# Arbitragem — rodada 6 (conta, PIN, cópia e dados)

Só 4 dos 8 especialistas entregaram (pesquisadora de UX, interação mobile, UI e sistemas, estados e resiliência). UX writer, finanças e confiança, idosos e acessibilidade pararam por limite de uso. Os relatórios ficam como lacuna: nenhum achado deles foi inventado.

## Feito (decisão das skills; sem função nova)
| Achado | Veredito | Mudança |
|---|---|---|
| Título do cartão quebra em 2–3 linhas e o ícone fica solto no meio (360 Maior) | Confirmado | Ícone alinhado ao topo e sem encolher (`items-start`, `shrink-0`) em Cópia automática, Aparelhos conectados e nome da conta |
| E-mail do responsável quebrado no meio da palavra (360 Maior) | Confirmado | Frase numa linha, e-mail sozinho na linha de baixo com área de toque maior |
| PIN: não diz quantos números | Confirmado (a regra já existe: 4 a 6) | Linha "O PIN tem de 4 a 6 números." no formulário; botões podem quebrar de linha em vez de espremer |
| Tela "Digite o PIN" sem saída nem dica do que fazer ao esquecer | Confirmado | Texto fixo sob o botão: "Esqueceu o PIN? Só limpando os dados do site. Os lançamentos que você não salvou numa cópia se perdem." (o mesmo que a tela Sobre já diz) |

## Rejeitado ou adiado
- Tirar o banner "Digitar o código" ou o bloco "Responsável pelos seus dados" da Minha conta: mexe em que informação aparece onde (decisão de produto).
- "Destravar"/"Abrir" apagados: é o estado desabilitado padrão do sistema; contraste de botão desabilitado é isento. A dica nova do PIN cobre a dúvida.
- Cartão "Celular dividido" separado em Sobre: reorganização maior, vai para decisão.

## Para o usuário decidir
1. Caixa "Apagar também os lançamentos deste aparelho" já vem marcada (3 especialistas pedem desmarcada) — muda o padrão de uma ação destrutiva.
2. Banner "Digitar o código" repete o cartão "Cópia automática": manter os dois, ou só um?
3. Frase única de segurança do código de recuperação ("anote num papel") e juntar "cópia automática" e "cópia de tudo" sob nomes claros.
4. Mover "Responsável pelos seus dados" para Sobre.
5. Perguntas para gente de verdade: quem esquece o PIN sabe o que fazer? "PIN" ou "senha de 4 números"? Onde a pessoa acha que o código de recuperação está?

## Medidas
Alvos pequenos que sobram: só caixas/interruptor com área de toque ampliada e links dentro de parágrafo. Vitrine e login: diff 0.
