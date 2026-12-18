# Análise de UX/UI de todas as telas — 2026-12-17

Skills usadas: impeccable (crítica com duas avaliações isoladas: A revisão de design, B detector e medidas) e playwright-cli (capturas e medidas). Fora de uso, de propósito: simular-usuarios (pedido), taste-skill (é para a vitrine e texto de apresentação), awesome-design-md (só referência de marca). A vitrine e o login ficaram fora.
Capturas: `capturas/` (13 telas × 3 combinações: 390 claro, 390 escuro, 360 com letra Maior; Conta e PIN copiadas da rodada 6). Lacuna: o relatório do ano não foi capturado (o script não achou a aba). Em Conta, a captura é anterior aos botões com contorno da rodada 6 (reforço).

## Avaliação B — evidência
- Detector: `[]` em `src` (não imprime quantos arquivos varreu; não julga layout).
- Contraste: 96 pares, todos ✓; mínimo 3,64:1 (borda de campo no escuro, componente, não texto).
- Navegador (390 e 360 Maior; Início, Dinheiro de casa, mês aberto, Meu negócio, mês do negócio, Sobre): 0 px de rolagem lateral, nada além da borda, nenhum texto abaixo de 14 px em Maior. Alvo menor que 44 px só nos links dentro de parágrafo em Sobre (22 px) e selects nativos escondidos (1 px, o controle visível passa).
- Não medidos: novo mês, tipos de gasto, diálogos, estados de erro, escuro no navegador.

## Avaliação A — design (28/40)
Especificidade: 6/10. A metade de cima de cada tela é desta marca (a nota verde, o guilhoché, notas e moedas). Da metade para baixo (Conta, Sobre, Tipos de gasto) vira formulário shadcn comum.
Heurísticas: status 3, mundo real 3, controle 3, consistência 3, prevenção de erro 3, reconhecimento 3, flexibilidade 2, minimalismo 2, erros 3, ajuda 3.
Carga cognitiva: mês aberto tem mais de 20 elementos tocáveis antes do primeiro gasto da lista; Sobre tem oito blocos seguidos.
Pontos fortes: a nota (uma resposta por tela); estado com palavra e ícone; letra Maior a 360 sem quebrar.

## Problemas, com a minha checagem
| # | Tela | Problema | Checagem | Gravidade |
|---|---|---|---|---|
| 1 | Mês aberto | "Falta pagar" aparece três vezes (cartão da faixa, bloco "Falta pagar", "Vencidas/Vencem") e empurra o anotar para baixo | Confirmado no código (`faixa-tres` + `BillsPanel`) | P1 |
| 2 | Mês aberto | Duas áreas de anotar seguidas (anotar rápido e lembrete "Quanto gastou de 13/12 a 16/12?") | Confirmado; o lembrete só aparece com dias sem anotar | P1 |
| 3 | Negócio, mês | Até 4 botões de anotar (vendas de hoje, total da semana, venda com detalhes, gasto com detalhes) em larguras diferentes | Plausível; o da semana só aparece depois de dias sem venda | P1 |
| 4 | Sobre | "Proteger meus dados" mistura cópia, senha da cópia, restaurar e PIN; o PIN fica no meio da página | Confirmado; o parágrafo foi encurtado na rodada 6, o resto segue | P2 |
| 5 | Conta | Botões sem contorno parecem texto solto | Já resolvido na rodada 6 (reforço); a captura era antiga | resolvido |
| 6 | Conta | Texto da cópia automática difícil | Já encurtado na rodada 6 (reforço) | resolvido |
| 7 | Tipos de gasto | Cartões altos com muito ar | Visto na captura; é densidade, não erro | P3 |
| 8 | Todas (modo exemplo) | Aviso do exemplo ocupa mais de um quinto da tela | Só no modo exemplo, não afeta quem usa de verdade | P3 |
Observações: "Entrou ✎" é o único cartão com lápis; "Menu" e "A+ Normal" têm o mesmo peso; o botão "Anotar" no escuro fica mais fraco; "Cobrar" do fiado fica dentro de "Opções"; a data sem dia da semana obriga a contar os dias do fiado.
Personas: idosa com baixa visão (dicas em cinza fino e pequeno); vendedora de bolo com fiado ("Cobrar" escondido, 4 botões de anotar); celular dividido (PIN longe no meio de Sobre).

## Para o usuário decidir
1. **Falta pagar em um lugar só** (problema 1): manter o cartão da faixa e tirar o bloco, ou o contrário. Recomendo manter o bloco (tem o "Paguei") e trocar o cartão "Falta pagar" da faixa por só o número, sem repetir "vencidas".
2. **Lembrete dos dias sem anotar** (2): subir de volta para antes do anotar, ou mantê-lo recolhido num botão "Dias sem anotar".
3. **Negócio** (3): reduzir para dois botões de anotar com detalhes lado a lado e levar "total da semana" para dentro de "Anotar as vendas do dia".
4. **Sobre** (4): dividir em três cartões (Cópia em arquivo, PIN, Avisos) e subir "Cuidado com golpes".
5. **"Cobrar" do fiado** fora de "Opções" (função existente, só muda de lugar).
6. **Identidade** nas telas de baixo (Conta, Sobre, Tipos de gasto): aplicar a nota e o guilhoché ou manter o formulário simples (app enxuto).
7. **"A+ Normal"** com peso de botão (hoje parece rótulo).
