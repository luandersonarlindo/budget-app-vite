# Especialista em acessibilidade (13 anos)

E1 | Falta pagar | 3 | Botão "Paguei" não diz qual conta (TalkBack lê "Paguei, botão" duas vezes); com Maior desce para a linha de baixo | nome acessível "Paguei Geladeira, R$ 180,00"
E2 | faixa Entrou/Já paguei/Falta pagar | 3 | "Falta pagar" em vermelho mesmo sem vencida (alerta só por cor); "Entrou" sublinhado parece link; rótulos finos e cinza | tirar sublinhado de "Entrou"; peso 600 nos rótulos
E3 | ordem de leitura | 3 | 4 blocos de ação antes de qualquer lista (nota, faixa, Falta pagar, pergunta dos dias, anotar) | "Anotar" logo após a nota; pergunta dos dias mais abaixo ou recolhida
E4 | selos de notas e moedas | 2 | ~13 px, claros sobre verde; em Maior quebram em 3 linhas | aria-hidden ou uma frase; 14 px
E5 | dicas ("Vai entrar como…", "Ex.:") | 2 | cinza pequeno sobre verde claro, 12–13 px, parecem < 4,5:1 | 14 px, tinta de texto, conferir no contraste.mjs
E6 | escuro, bordas | 2 | borda de "Mais" e "Adicionar gasto com detalhes" e dos campos some | borda --input com 3:1
E7 | "Ver os 3 gastos (2 pagas, 1 falta pagar)" | 2 | estado só em texto entre parênteses; em Maior quebra no meio | contagens em linha própria com StateWord
E8 | menu "Mais" | 1 | abre sobre a primeira barra de "Para onde foi" | ajustar posição

Bom, não mudar: a nota; estados com palavra e ícone; 360 px com Maior sem transbordar.
(O especialista disse "alvos de 44 px": em letra Normal a medida do navegador deu 36–40 px; vale a medida.)
Pergunta para pessoas reais: quem usa TalkBack/lupa prefere ouvir primeiro "Sobra R$ X" ou as contas vencidas?
