# Briefing — simulação 8 (Acessibilidade e inclusão), 2026-11-20

Versão do app: igual à simulação 2 (commit 5b5707e). Bloco 1 reaproveitado. Primeiro uso revelado em 3 passos (A abrir, B criar, C lançar), cada um com a pergunta 'o que você faz agora?' antes do próximo (lição da sim. 6). Fatos conferidos no código: FontSizeToggle aplica 125% e mostra só 'A A' em telas pequenas (sr-only sm:not-sr-only); ThemeToggle com 3 ícones sem texto; QuickAdd usa SpeechRecognition (indisponível em parte dos navegadores); sem service worker (precisa de internet); build ~1 MB.

## Bloco 1 — Problema (Fase 1, sem citar o app)

No Brasil, a maioria das pessoas controla dinheiro de um jeito improvisado:

- **Caderninho ou bloco de notas do celular**: anota algumas contas, esquece outras, perde o caderno.
- **Planilha** (Excel ou Google Sheets): quem sabe montar usa; quem não sabe baixa um modelo pronto e larga em duas semanas.
- **App do banco** (Nubank, Inter, Caixa, Bradesco): mostra o extrato e às vezes separa por categoria, mas cada banco mostra só o seu, e o dinheiro está espalhado entre conta, cartão, Pix, dinheiro vivo.
- **"Olho o saldo e torço"**: muita gente só sabe que o dinheiro acabou quando acaba. Chega no dia 20 sem saber para onde foi o salário.
- **Contas fixas e parcelas**: aluguel, luz, internet, cartão parcelado, empréstimo consignado, carnê. É fácil esquecer uma e pagar juros.
- **Pequeno negócio / MEI**: quem vende comida, doce, roupa, faz unha ou conserta coisas costuma misturar o dinheiro do negócio com o de casa. Vende fiado e anota no caderno. A maquininha mostra o que entrou, mas não o que saiu (ingrediente, gás, transporte, embalagem). No fim do mês, a pessoa não sabe se teve lucro ou se só girou dinheiro.
- **Dividir com outras pessoas**: casal que divide contas, filho que ajuda os pais, família que junta dinheiro — tudo combinado por WhatsApp e de cabeça.


## Passo A — Você abre o link (no seu celular, com a sua internet)

Um parente mandou o link no WhatsApp: "Mãe/pai/vó, esse site é de graça pra anotar os gastos, testa aí."

- O site não é aplicativo: abre no navegador. Ele **precisa de internet toda vez que abre** (não funciona sem sinal). Na primeira vez baixa cerca de 1 MB.
- No alto da tela, letras pequenas (tamanho de letra comum de site). À esquerda, um ícone pequeno de risquinhos (é o menu, sem nome). À direita, um botão com **"A A"** (um A pequeno e um A maior; no celular não aparece escrito "Letra grande") e três ícones pequenos (um computador, um sol, uma lua) para claro/escuro.
- No meio: um desenho de carteira e o texto "Nenhum orçamento cadastrado — Crie seu primeiro orçamento para começar a controlar suas finanças." e um botão verde-escuro **"Adicionar Orçamento"**. Acima, mais dois botões: "Gerenciar Categorias" e "Exportar / Importar".
- O fundo é claro (branco), os textos secundários são cinza-claro.
- Se você tocar no "A A", tudo na tela fica 25% maior (só esse tamanho; não tem maior que isso). Se tocar na lua, a tela fica escura com letra clara.
- O site não lê nada em voz alta. Ele funciona com o leitor de tela do celular (TalkBack/VoiceOver), mas alguns botões só têm ícone.

**Responda antes de seguir:** Você consegue ler o que está na tela? O que você faz agora? Toca em quê? Acha o "A A"? Se você desistiria aqui, diga.

## Passo B — Se você tocou em "Adicionar Orçamento"

- Abre um formulário: título "Novo orçamento" com um ícone (i) pequeno (no celular quase nunca abre a explicação).
- Dois campos em branco, sem exemplo dentro: **"Nome do orçamento"** e **"Valor"**. No campo Valor o teclado de números aparece e o valor vira dinheiro sozinho (ex.: digita 150000 e aparece R$ 1.500,00).
- Um botão de ligar/desligar "Personalizar categorias" (se ligar, aparecem caixinhas com porcentagens que precisam somar 100%).
- Botões **"Salvar"** e **"Cancelar"**. Se faltar o nome ou o valor, "Salvar" **não faz nada e não avisa**.
- Depois de salvar, volta para a lista com um cartão do orçamento e o botão **"Ver despesas"**, e três ícones sem nome (editar, copiar, apagar).

**Responda antes de seguir:** O que você escreve em cada campo (de verdade)? Consegue digitar? O que faz se "Salvar" não fizer nada? Depois de salvar, sabe o que fazer? Se desistiria aqui, diga.

## Passo C — Se você tocou em "Ver despesas"

- Aparece uma linha para **lançar rápido**: um campo com o texto apagado "Ex.: mercado 52,30", uma caixinha para escolher a categoria (Essencial, Reserva, Lazer), um **ícone de microfone** e o botão **"Lançar"**.
- Se você tocar no microfone (quando ele aparece: precisa de internet e de um navegador que aceite; em alguns celulares e no Firefox não aparece), você fala "mercado cinquenta e dois e trinta" e o site escreve: 'Ouvi: "mercado 52,30". Confira e toque em Lançar.' Uma frase curta por vez.
- Depois de lançar, o gasto aparece na lista e a barra da categoria enche (verde; amarela a partir de 70%; vermelha a partir de 90%). Não aparece mensagem grande de "deu certo".
- Também tem "Adicionar Despesa" (formulário com descrição, valor, data, categoria, status e "Conta fixa").

**Responda:** Conseguiu lançar um gasto? Por digitação ou por voz? Viu que deu certo? O que mais atrapalhou do Passo A até aqui?
Depois, escreva a linha exata "CONSEGUIU: sim" ou "CONSEGUIU: não" (sim = abriu, criou o orçamento E lançou um gasto, sozinho, sem pedir ajuda).

## Bloco 3 — Pontos fracos de acesso (conferidos no código em 2026-11-20)

1. **Precisa de internet para abrir**, toda vez. Sem sinal, a tela não carrega.
2. **"Letra grande" aumenta só 25%** e, no celular, o botão mostra só "A A", sem a palavra.
3. **Tema claro com textos cinza-claro**; contraste fraco para quem enxerga pouco. O tema escuro existe (ícone da lua), mas sem nome.
4. **O site não fala nada.** Não lê os valores em voz alta; depende do leitor de tela do celular, e vários botões só têm ícone.
5. **O microfone só lança uma frase curta** e só aparece em alguns celulares/navegadores, com internet. O nome do orçamento e o valor precisam ser digitados.
6. **Palavras difíceis**: orçamento, categoria, percentual, exportar, importar, CSV, status, pendente.
7. **Botões pequenos e próximos** no topo e ícones sem texto (editar, copiar, apagar).
8. **Dados só no aparelho**: se o celular for de outra pessoa (filho, neta), os dados ficam no celular dela.
9. **Não tem versão por áudio, SMS ou ligação**; só o site.
10. Continuam valendo: sem aviso no celular, sem conta, projeto de uma pessoa só.

