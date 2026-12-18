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

---

# Segunda passada: taste-skill nas telas do app (2026-12-17)

Liberada pelo responsável para as demais telas (vitrine e login seguem fora). A taste-skill é feita para sites de empresa; no app valem as partes de texto e de sistema: `copy.md` e `copy-voice.md` (texto claro, títulos com substantivo, botões com verbo, uma palavra por ação), "um sistema só" e a regra de legenda. Efeitos, fotos, cenas, momentos e o checador de seções (`gate`, `check.mjs`) não se aplicam a um app em modo Operate e não foram usados.

## O que rodei
`copy-lint.mjs --kind software` sobre o texto renderizado de 10 telas do modo exemplo (início, casa, novo mês, tipos de gasto, mês, anotar com detalhes, negócio, mês do negócio, detalhes do lucro, Sobre): **0 FAIL e 0 WARN em todas** (sem palavra-chave de propaganda, sem resíduo, sem tique de frase). Também li os 60 rótulos de botão e todos os títulos das telas contra as cinco regras de texto.

## Achados da taste-skill
| # | Regra | Achado | Gravidade |
|---|---|---|---|
| T1 | Botão = verbo + o que a pessoa recebe; nunca "Mais" | O botão "Mais" no mês não diz o que abre (tem "Trazer extrato ou planilha" e "Mandar o mês no WhatsApp") | P2 |
| T2 | Uma ação, uma palavra | A mesma tarefa de anotar tem sete redações: "Anotar", "Anotar com mais detalhes", "Venda com detalhes", "Gasto com detalhes", "Anotar as vendas de hoje", "Anotar o total da semana", "Anotar total" | P2 |
| T3 | Legenda sob imagem: nenhuma; crédito em uma linha no rodapé | O estado vazio põe "Ilustração: Storyset" logo abaixo do desenho (`EmptyState.jsx`); os Termos já têm a atribuição | P3 |
| T4 | Título com substantivo | Passa: Dinheiro de casa, Novo mês, Tipos de gasto, Meu negócio, Sobre e privacidade. "Anotar gasto" (título do diálogo) é verbo, aceitável porque é a ação | ok |
| T5 | Texto claro, sem figura de linguagem | Passa. "Sobra depois de pagar tudo", "Lucrei (vendi menos gastei)", "Conta só o que você anotou." são frases que se dizem em voz alta | ok |
| T6 | Um sistema (um botão, um cartão, um raio) | Passa em geral: verde cheio, contorno, fantasma e vermelho, cada um com um papel; a Conta agora com contorno | ok |
| T7 | Uma ação principal com um nome | "Anotar" é a principal e aparece igual no mês; no negócio ela se divide (T2) | P2 |

## Correções que a taste-skill pede (sem função nova)
- T1: trocar "Mais" por "Outras formas" ou "Extrato e WhatsApp" (verbo+objeto: "Trazer extrato ou enviar").
- T2: padronizar: "Anotar" (rápido), "Anotar com detalhes" (formulário, o mesmo texto no gasto e na venda, que já se distinguem pelo diálogo), "Anotar o dia" e "Anotar a semana" no negócio.
- T3: mover o crédito para a tela Sobre (uma linha) e tirar a legenda do estado vazio.

## Decisões para o responsável
1. T1: renomear "Mais" → "Extrato e WhatsApp" (A) ou manter (B). Recomendo A.
2. T2: padronizar os sete nomes de anotar. Recomendo A.
3. T3: crédito da ilustração só no rodapé de Sobre. Recomendo A, mas o crédito ao lado do desenho é o jeito do Formandos; fica a seu critério.

## Aplicado (2026-12-17)
T1 "Mais" → "Extrato e WhatsApp"; T2 nomes: "Anotar", "Anotar com detalhes", "Anotar venda/gasto com detalhes", "Anotar o dia", "Anotar a semana", "Anotar o total"; T3 o crédito da ilustração saiu do estado vazio e foi para o fim de Sobre e privacidade. Problema 1: "Falta pagar" agora está num lugar só, o título do bloco ("Falta pagar: R$ X", vermelho com conta vencida); a faixa do mês ficou com "Entrou" e "Já paguei". Verificações: eslint limpo; vitest 200 | 21; detector `[]`; contraste 0; vitrine/login sem diff; 360 Maior sem rolagem lateral.

## Aplicado: Sobre e privacidade em cartões (2026-12-17)
Ordem nova: "Salvar uma cópia dos meus dados" (cópia em arquivo e planilhas), "Cuidado com golpes" (subiu), "Proteger o celular com PIN", "Avisos deste aparelho", "Quem responde pelo Budget App", "Responsável pelos seus dados" e "Recursos em teste". O texto de abertura da tela passou a "Como não perder seus lançamentos, como proteger o celular e quem responde pelo app." Verificado a 390 escuro e 360 Maior: sem rolagem lateral; eslint, vitest (200 | 21), detector e contraste limpos; vitrine/login sem diff.

## Aplicado: aba DAS (2026-12-17)
Início padrão no mês atual; "Marcar as N vencidas como pagas" (com Desfazer); lista "para pagar" do mais antigo ao mais novo, só o primeiro com botão cheio; pagas recolhidas; filtros removidos; resumo "Falta pagar: N guias vencidas" com a mais antiga; botão do Portal no topo; "Referente a [mês]"; palavra de estado "Vencida"/"Paga" com ícone (igual ao bloco de contas); "Paguei hoje" + "Outra data"; link de início com 44 px; nota "não calcula valor" no fim; aviso na aba Meses. Verificado a 390 claro/escuro e 360 Maior, sem rolagem lateral.
