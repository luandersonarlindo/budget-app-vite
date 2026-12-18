# Levantamento de requisitos do Budget App [especulação]

2026-11-20 · baseado em 10 simulações de usuários (160 personas sintéticas, 16 por simulação) · relatórios em `docs/simulacoes/`

**Atualizado em 2026-12-04 com a série 2** (mais 10 simulações na versão de produção): requisitos novos RF-52 a RF-63 e RNF-16, prioridades revistas e uma nova ordem dos próximos passos. A comparação entre as séries está em `docs/simulacoes/levantamento-series-1-e-2.md`. Nas tabelas, "S2-N" é a simulação N da série 2.

**Desde 2026-12-06**, a história do projeto (PMBOK, OKR e sprints reconstituídos) está em [`projeto/`](projeto/README.md). Este documento continua sendo a fonte dos requisitos (RF e RNF), das decisões D1 a D9 e do que falta.

## Como ler este documento

- **Tudo aqui é especulação.** As personas são simuladas por modelo de linguagem; elas indicam o que provavelmente importa, não provam. A seção "O que validar com pessoas reais" diz o que precisa ser confirmado antes de investir.
- **Fonte:** cada requisito cita as simulações que o sustentam (S1 a S10) e, entre parênteses, quantas personas o pediram ou foram travadas por ele (contagem aproximada, tirada dos relatórios).
- **Prioridade:**
  - **P0**: disparou ou quase disparou uma condição de parada, ou aparece como bloqueio em 3 ou mais simulações.
  - **P1**: bloqueio forte de um segmento, ou pedido repetido em 2 simulações.
  - **P2**: melhoria pedida por poucos, ou dependente de outro requisito.
- **Servidor:** "sim" quando depende de conta e backend (branch `deploy-server`, que ainda não tem backend).

## Resultado das 10 simulações

| # | Tema | Resultado | Nota (F3 → R3) | O que decidiu |
|---|---|---|---|---|
| S1 | App inteiro | REPROVADO | 1,69 → 1,44 | digitar tudo à mão (5); dados presos no aparelho (6) |
| S2 | App inteiro, depois de 12 melhorias | REPROVADO | 2,62 → 2,69 | dados presos no aparelho (6) |
| S3 | Orçamento pessoal | REPROVADO | 2,50 → 2,44 | 5 de 10 pessoas físicas disseram "não" |
| S4 | Negócio / MEI | APROVADO | 2,75 → 2,63 | aprovado pelo fiado; 0 "sim" |
| S5 | Confiança e dados | APROVADO (por 1) | 2,62 → 2,62 | 7 de 16 não confiariam; nenhum recomendador indicaria |
| S6 | Primeiro uso | APROVADO (com viés) | 3,12 → 3,50 | "orçamento" confundiu 14 |
| S7 | Hábito e retenção | REPROVADO | 2,00 → 2,81 | 14 de 16 pararam antes do 1º mês; "o site não avisa nada" |
| S8 | Acessibilidade e inclusão | APROVADO (com ressalva) | 3,00 → 3,44 | nenhum dos 4 idosos conseguiu sozinho; sem internet bloqueia o uso diário |
| S9 | Família, casal e sócios | REPROVADO | 1,69 → 1,62 | 15 de 16 não dividiriam |
| S10 | Conta e sincronização | APROVADO | 5,31 → 6,38 | 10 de 16 criariam conta; 12 com a proposta revisada |

**Leitura geral:** o site como é hoje resolve pouco do que as pessoas precisam. A nota média ficou entre 1,6 e 3,5 em todas as simulações sobre o produto atual. A única nota acima de 5 foi para uma proposta que ainda não existe: a conta com sincronização (S10). Os quatro problemas que mais aparecem são:

1. **Perder os dados.** Os dados ficam presos no aparelho (S1, S2, S5, S9, S10).
2. **Esquecer de usar.** O site não avisa nada, e a pessoa para de abrir (S2, S3, S7).
3. **Não entender a primeira tela**, especialmente idosos e quem lê pouco (S6, S8).
4. **Precisar de internet toda vez** que abre o site (S2, S3, S7, S8).

## O que já existe

Implementado depois da S1 (commits `dd89835` a `5b5707e`) e avaliado da S2 em diante:

| Item | Commit | Avaliação nas simulações |
|---|---|---|
| Página "Sobre e privacidade" e rótulos em linguagem simples | `dd89835` | reduziu a desconfiança (S5), mas "orçamento" ainda confunde (S6, S8) |
| Data em cada lançamento | `ef78e81` | base para vencimento e relatório; sem queixas |
| Conta fixa que vai para o mês seguinte | `bff79fd` | útil, mas ninguém lembra de criar o mês novo (S7) |
| Painel "Contas a pagar" e alerta de vencida | `d207f98` | valorizado, mas só aparece com o site aberto (S7) |
| Cópia de segurança, restauração e lembrete de 7 dias | `716b4a1` | não resolve a perda de dados; arquivo sem senha preocupa (S5) |
| Fiado com botão "Cobrar" no WhatsApp | `ced6506` | item mais elogiado do Negócio (S4, S7) |
| Relatório do ano para a declaração do MEI | `41d27ba` | condição do contador para indicar (S4) |
| Importar extrato CSV (Nubank, Inter) | `f9e303f` | ajuda quem tem banco digital; faltam outros bancos e maquininhas (S3, S4) |
| Lançamento rápido em uma linha, com voz | `2bb40a6` | ajudou quem tem tremor e dislexia (S8); a voz só aceita frase curta |
| Botão "Letra grande" | `bdf70fb` | insuficiente: aumenta só 25% e não diz o que faz (S8) |
| Importar cópia sem duplicar | `5b5707e` | não junta os dados de duas pessoas (S9) |

## Decisão de 2026-12-05: voltar à essência

A análise em `docs/analise-essencia.md` mostrou que o app cresceu 4,6 vezes em código desde a primeira simulação, quase tudo com base em personas, e que a tela ficou cheia. A proposta foi aplicada inteira (commit `afc4835`):

- **Congelados** (saem da tela; o código fica, atrás de "Recursos em teste", desligado):
  - RF-24, RF-26 e RF-27;
  - todo o dividir por convite: RF-44 a RF-48, RF-50 e RF-51.
- **Juntados:**
  - cópia e planilhas num lugar só, em "Sobre e privacidade".
- **Removidos:**
  - RF-18 ("Ajudei ou emprestei");
  - depois, a pedido do responsável: RF-17 (Metas), RF-63 (a tela "Dívidas e parcelas"; a compra parcelada do RF-15 continua no mês) e a aba "Dividir e lembrar". Essa aba tinha o RF-19 (quem pagou e o acerto) e os lembretes de cada conta fixa na agenda. O lembrete diário de anotar (RF-54) e os avisos do app (RF-30) continuam; o botão dos avisos foi para "Sobre e privacidade".
- **Só para MEI:** RF-25, RF-64 e o relatório do ano. O app pergunta uma vez "Você é MEI?".
- **Simplificado:** os gráficos de Pareto e de evolução viraram duas listas.
- **Regra para o que entra:** uma função nova só entra se o responsável decidir, pelo próprio uso, ou se for um risco de segurança, e vai para o "Mais" ou tira outra da tela. Os testes com pessoas reais (passo 9) ficam para depois do lançamento: hoje só o responsável tem acesso.

## Requisitos funcionais

### Primeiro uso e linguagem

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-01 | A primeira tela pergunta "Quanto entra neste mês?", com o mês já preenchido ("Novembro 2026") e o lançamento rápido logo abaixo. A palavra "orçamento" não aparece. | S6 (14), S8 (11), S3 | P0 | não |
| RF-02 | "Salvar" com campo vazio mostra a mensagem ao lado do campo. Todo lançamento confirma com "Gasto lançado: mercado R$ 52,30", também anunciado ao leitor de tela. | S6 (7), S8 (10) | P0 | não |
| RF-03 | Depois de criar o mês, o site abre direto nele, sem voltar para a lista. | S6 (5) | P1 | não |
| RF-04 | Cada campo tem um texto de ajuda visível com exemplo ("Ex.: 1.518,00"). O ícone (i) é removido. | S6 (13) | P1 | não |
| RF-05 | Na primeira tela há dois cartões grandes: "Meu dinheiro de casa" e "Meu negócio / vendas". O menu tem rótulo escrito. | S6 (4), S8 | P1 | não |
| RF-06 | "Exportar / Importar" e "Gerenciar categorias" ficam escondidos até haver dados. "Exportar JSON" passa a se chamar "Salvar cópia". | S6 (9), S8 | P1 | não |
| RF-07 | Modo "testar com exemplo", com dados fictícios e um botão "começar de verdade". | S5 (7), S6 (6), S2-1 (bloqueio para 5), S2-2 (13) | **P0** (era P1) | não |
| RF-08 | Um vídeo de 1 minuto mostrando o primeiro gasto, com legenda e Libras. | S6 (6), S8 (3) | P2 | não |
| RF-09 | As categorias padrão são da vida real ("Casa e moradia", "Dívidas e parcelas", "Comida", "Transporte"). A regra 50/20/30 vira sugestão opcional. | S1, S3 (9), S2-1 (6), S2-3 (14), S2-10 (10) | P1 | não |
| RF-10 | O valor do mês pode ser a soma do que entra (salário, bico, Bolsa Família), para quem tem renda variável. | S3 (4) | P2 | feito (2026-12-05) |

### Lançar gastos e vendas

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-11 | **Mês novo automático:** no primeiro acesso do mês, o site copia sozinho as contas fixas e avisa ("Novembro começou: 4 contas fixas já estão aí"). | S7 (14) | P0 | não |
| RF-12 | Microfone visível desde a primeira tela, também para o valor do mês. Aceita frase longa ("vendi 3 marmitas de 18 pra Joana fiado"). | S4 (5), S6 (2), S8 (5) | P1 | não |
| RF-13 | Ler em voz alta o que foi lançado e o saldo, com um botão "Ouvir". | S8 (9) | P1 | não |
| RF-14 | "Fechar o dia" no Negócio: lançar o total do dia (dinheiro, Pix, cartão) em dois toques. Ao voltar depois de dias sem usar, oferecer "lançar só o total da semana", sem mostrar uma lista de atrasos. | S4 (5), S7 (4) | P1 | não |
| RF-15 | Compra parcelada ("3 de 12") que se lança sozinha nos meses seguintes. Dívida com saldo devedor. | S3 (6 a 13) | P1 | não |
| RF-16 | "Quanto posso gastar por dia" até o próximo pagamento. | S3 (3) | P2 | feito (2026-12-05) |
| RF-17 | Metas de economia ("quanto falta e em que mês chego") e comparação entre meses. | S2 (4), S3 (2 a 7), S2-1 (2), S2-10 (4 "muito"; 12 aceitam) | **P1** (era P2) | removido (2026-12-05) |
| RF-18 | **Reescrito em 2026-12-04:** "Ajudei / emprestei" no Dinheiro de casa, **sem o botão "Cobrar"**: só para a pessoa ver quanto deu no mês e quanto voltou. | S3 (1 a 3), S2-10 (1 "muito"; P07 e P16 querem sem mensagem ao parente) | P2 | removido (2026-12-05) |
| RF-19 | "Quem pagou o quê" no mês e acerto ("Rafael deve R$ 80 a Thaís"), com divisão ajustável (50/50, 60/40). Funciona num celular só. | S9 (5) | P2 | removido (2026-12-05) |

### Importar

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-20 | Importar o relatório das maquininhas (Stone, PagBank, InfinitePay, Ton, Mercado Pago) e da Shopee. | S2 (3 a 6), S4 (8), S7 | P1 | não |
| RF-21 | A tela de importação explica como exportar o CSV em cada banco. Aceitar BB, Itaú e OFX. | S3 (4), S2-1 (4), S2-10 (4 "muito") | P2 | não |

### Negócio / MEI

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-22 | Lembrete do DAS no dia 20 e aviso de DAS atrasado no painel. | S2 (3), S4 (4) | P1 | não |
| RF-23 | Categoria ou etiqueta nas receitas e despesas, e "lucro por produto" (preço menos custo informado). | S4 (6) | P1 | não |
| RF-24 | Comissão por profissional ("quem atendeu" e %), com gorjeta fora do resultado. | S4 (2), S9 (1) | P2 | congelado (2026-12-05) |
| RF-25 | Tipo da venda (comércio ou serviço) e aviso de que o faturamento está chegando ao teto do MEI (barra no relatório do ano, aviso aos 80%). | S2 (2), S2-6 (3), S2-10 (2) | **P1** (era P2) | não |
| RF-26 | Venda parcelada no cartão: mostrar quanto cai em cada mês. | S4 (1 a 2) | P2 | congelado (2026-12-05) |
| RF-27 | Visão semanal do resultado. | S2 (2) | P2 | congelado (2026-12-05) |
| RF-28 | Texto junto do relatório do ano: "este site não envia nada à Receita". | S4 (3), S5 (1) | P2 | não |

### Lembretes e hábito

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-29 | **Lembrete na agenda do celular, sem servidor:** um botão "Me lembrar toda semana" gera um evento recorrente (.ics). Cada conta fixa ganha um evento no vencimento. | S7 | P0 | não |
| RF-30 | **Notificação local** de conta vencendo, DAS e fiado (depende do RNF-01). | S2 (4 a 11), S3 (13), S7 (15) | P0 | não |
| RF-31 | Aviso pelo WhatsApp (conta vencendo, fiado atrasado, fechar o caixa). | S7 (13) | P1 | sim |
| RF-32 | Resumo da semana para compartilhar no WhatsApp com um toque, para desafios de grupo e duplas de cobrança. | S7 (11) | P1 | não |

### Cópia, privacidade e aparelho compartilhado

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-33 | No iPhone, avisar no primeiro uso que os dados podem sumir depois de 7 dias sem abrir, e ensinar a "Adicionar à Tela de Início". | S7 (4) | P0 | não |
| RF-34 | "Restaurar cópia" junta os lançamentos um a um, em vez de criar "Nov-2026 (importado)" ao lado. | S9 (6) | P1 | não |
| RF-35 | Cópia com senha opcional: o arquivo é criptografado e não abre sem a senha. | S5 (8) | P1 | não |
| RF-36 | PIN opcional para abrir o site, para celular compartilhado. O botão "sair rápido" saiu em 2026-12-05, por decisão do responsável. | S5 (3), S9 (8) | P1 | não |
| RF-37 | Uma regra única, escrita no site, de onde guardar a cópia. **Absorvido pelo RF-54 em 2026-12-04.** | S5 (6), S2-10 (13 aceitam, 1 "muito") | P2 | não |
| RF-38 | Página "Como conferir que nada sai do seu celular" e botão "Apagar todos os meus dados". **Absorvido pelo RNF-16 em 2026-12-04** ("Apagar a conta" já existe). | S5 (3 a 4), S2-10 (4 "muito") | P2 | não |

### Conta e sincronização (aprovado na S10)

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-39 | **Conta opcional** com cópia automática e o mesmo conteúdo no celular e no computador. Quem não quiser continua sem conta, só no aparelho. | S1, S2 (bloqueio de parada), S10 (10 a 12) | P0 | sim |
| RF-40 | **Entrar sem SMS:** código por e-mail ou "Entrar com Google", com e-mail de reserva. | S10 (13), S2-1 (5), S2-2 (6) | P0 | sim |
| RF-41 | **Exportar tudo e apagar a conta**, visíveis antes de criar. | S9, S10 (6) | P0 | sim |
| RF-42 | Ao criar a conta, oferecer subir o que já foi lançado no aparelho. | S10 | P1 | sim |
| RF-43 | **Conta da família:** um filho ou filha cria e guarda a recuperação para o pai ou a mãe, e pode ver os gastos de longe se a pessoa permitir. | S8 (1), S10 (4) | P1 | sim |

### Uso compartilhado (depende do RF-39)

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-44 | **Parte "só minha"** para cada pessoa, invisível para quem divide e fora de qualquer histórico. É pré-requisito do RF-45. Em casa, "Só minha" é o padrão de cada lançamento (ou a pergunta ao salvar); no Negócio, "Dividido". | S9 (11), S2-9 (15 usariam; 11 pedem o padrão) | P1 | congelado (2026-12-05) |
| RF-45 | Orçamento ou negócio compartilhado por convite no WhatsApp, com os dois lançando em celulares diferentes. | S2, S3, S4, S9 (15) | P1 | congelado (2026-12-05) |
| RF-46 | No Negócio, histórico de quem lançou, mudou e apagou, que ninguém consegue apagar e que é igual para todos os sócios. | S9 (6) | P1 | congelado (2026-12-05) |
| RF-47 | Em casa, "quem lançou" aparece de forma leve, sem destacar exclusões e sem placar de quem gastou mais. | S9 (8) | P1 | congelado (2026-12-05) |
| RF-48 | Papéis no Negócio: o funcionário só lança vendas e não vê o resultado nem a retirada do dono. | S9 (4), S10 (1) | P1 | congelado (2026-12-05) |
| RF-49 | Quem não usa o site (marido, avó, ex-marido) recebe um resumo pelo WhatsApp, em texto ou link só de leitura. | S9 (7) | P2 | parcial |
| RF-50 | Acesso do contador, só de leitura. | S4 (3), S10 (1) | P2 | congelado (2026-12-05) |
| RF-51 | Registro exportável que sirva de prova (PDF com quem lançou e quando), para pensão e sociedade. | S9 (2) | P2 | congelado (2026-12-05) |

### Novos na série 2 (2026-12-04)

| ID | Requisito | Fontes | Prioridade | Servidor |
|---|---|---|---|---|
| RF-52 | **O PIN tranca de novo** quando o app volta a ficar visível depois de 1 minuto fora (ou na hora, se a pessoa escolher). | S2-4 (9) | **P0** (risco R-09) | não |
| RF-53 | **Avisos e lembretes neutros por padrão** ("Você tem algo para ver"), sem nome nem valor; o detalhe só se a pessoa escolher, com o exemplo à vista. | S2-4 (12) | **P0** (risco R-09) | não |
| RF-54 | **Oferecer o que protege, uma vez cada, sem ligar sozinho:** o PIN ("Alguém mais usa este celular?") no primeiro uso; a cópia automática e o lembrete diário depois do primeiro lançamento. A cópia vem explicada numa frase, com a regra de onde guardar o código (RF-37). | S2-2 (6), S2-3 (10), S2-4 (16), S2-5 (14), S2-8 (16) | **P0** | não |
| RF-55 | **Num celular novo**, ao entrar numa conta com cópia: "Sua conta tem uma cópia guardada. Digite o código para trazer seus lançamentos." | S2-8 (13) | P1 | sim |
| RF-56 | **"Quanto você gastou nesses dias?"** ao voltar depois de 2 ou mais dias sem anotar: um campo só para o total, com "Pular". | S2-5 (15) | P1 | não |
| RF-57 | **Retrato do mês na virada** (entrou, gastou, sobrou, o tipo de gasto mais alto e o mês anterior), com botão para o WhatsApp. | S2-5 (7) | P1 | não |
| RF-58 | **Tela do mês enxuta:** o campo de anotar e "Sobra no mês" em cima, depois a lista; importar, dividir e lembretes num "Mais". | S2-3 (15) | P1 | não |
| RF-59 | **Lucro de verdade no Negócio:** "Retirei para casa" fora dos gastos; "Gastei hoje" no "Fechar o dia"; uma linha "o que falta para o lucro ser real". | S2-6 (6, 13 e 16) | P1 | não |
| RF-60 | Taxa da maquininha (%) no "Fechar o dia", guardada uma vez e lançada como gasto. | S2-6 (3), S2-10 (2) | P2 | não |
| RF-61 | **Fiado com pagamento parcial** (abate do saldo), que serve também para encomenda com sinal. | S2-6 (2), S2-9 (3), S2-10 (3) | P1 | não |
| RF-62 | Importar de uma planilha com colunas simples (data, descrição, valor). | S2-10 (3) | P2 | não |
| RF-63 | Dívidas com juros e plano de quitação ("qual pagar primeiro e em que mês acaba"). | S2-1 (3), S2-10 (1) | P2 | removido (2026-12-05) |
| RF-64 | **DAS do MEI, mês a mês** (refaz o RF-22, decisão D8): no Negócio, uma área "DAS do MEI" com uma linha por mês (competência e vencimento no dia 20 do mês seguinte) e a situação "Paga em 15/12", "Vence em 20/01" ou "Vencida desde 20/11" (rodada 9, 2026-12-17: sem filtros; o que falta pagar vem primeiro, do mais antigo ao mais novo, e as pagas ficam recolhidas); no topo, "Falta pagar: 2 guias vencidas" ou "Tudo em dia", com o botão da guia no Portal logo abaixo; "Paguei hoje" (um toque), "Outra data" e "Desfazer"; "Marcar as N vencidas como pagas" para quem já pagou antes de usar o app (com Desfazer); o mês de início é escolhido pela pessoa e o padrão é o mês atual; aviso de uma linha na aba Meses quando há guia vencida. Lembrete opcional na agenda e aviso neutro (RF-53). Sem cálculo de valor ou multa, com link para o Portal do Empreendedor. | S2 (3), S4 (4), S2-6 (3), S2-10 (5) | P1 | não |

## Requisitos não funcionais

| ID | Requisito | Fontes | Prioridade |
|---|---|---|---|
| RNF-01 | **Funcionar sem internet** depois do primeiro acesso e ser instalável na tela inicial (PWA com service worker). Com conta, sincronizar quando o sinal voltar. | S2 (11), S3, S4, S7 (15), S8 (12), S10 | P0 |
| RNF-02 | **Contraste:** nenhum texto importante em cinza-claro; atender WCAG AA nos dois temas. | S6 (1), S8 (13) | P0 |
| RNF-03 | **"Letra grande" escrito por extenso** também no celular, com 2 ou 3 tamanhos (125% e 150%; o 175% saiu em 2026-12-05, por decisão do responsável). | S8 (10) | P0 |
| RNF-04 | **Botões com texto** (Editar, Copiar, Apagar), área de toque de pelo menos 48 px, mais espaço entre eles e confirmação antes de apagar. | S8 (14), S9 | P0 |
| RNF-05 | **Linguagem do dia a dia:** sem "orçamento", "categoria", "status", "exportar", "CSV" nem "percentual" nas telas principais; nada em inglês. | S1, S6 (14), S8 (11) | P0 |
| RNF-06 | Tema escuro com nome ("Tela escura"), não só o ícone da lua. | S8 (5) | P1 |
| RNF-07 | Leitor de tela: confirmações anunciadas (`aria-live`) e todos os botões com nome; testar com TalkBack e VoiceOver. | S8 | P1 |
| RNF-08 | Leve para celular simples: download inicial de até cerca de 1 MB e uso aceitável com 1 GB de RAM. | S8 (2) | P2 |
| RNF-09 | **Privacidade por padrão:** sem conta, nada sai do aparelho. A conta nunca é obrigatória nem empurrada. | S5, S10 (4 que não criariam conta em nenhuma versão) | P0 |
| RNF-10 | **LGPD:** responsável pelos dados com nome, cidade e e-mail; política de privacidade e termos curtos, em linguagem simples. | S5 (3), S9, S10 (6) | P0 (antes do servidor) |
| RNF-11 | **Segurança do servidor:** criptografia de ponta a ponta com recuperação que não dependa de decorar nada (ver D1); revisão externa publicada **antes** do lançamento; código do servidor aberto. | S10 (8 condicionam a adesão à revisão) | P0 (antes do servidor) |
| RNF-12 | **Antigolpe:** nunca pedir o código por telefone ou WhatsApp, e dizer isso no e-mail do código e na página Sobre. | S10 (12) | P0 |
| RNF-13 | **Continuidade:** se o projeto parar, avisar com 60 dias de antecedência e manter a exportação disponível. | S5, S10 | P1 |
| RNF-14 | Grátis, sem propaganda e sem venda de dados. | S5, S10 | P0 |
| RNF-15 | Responsável formal (MEI ou CNPJ), canal de suporte e app na loja (PWA instalável ou Play Store). | S5 (8), S10 (6) | P2 |
| RNF-16 | **Página "Quem responde e como levar tudo embora"** (2026-12-04): nome e contato do responsável, quem paga a hospedagem e quanto custa, onde ficam os dados, o que foi revisado e por quem, o que acontece se o projeto parar (RNF-13) e os botões de baixar tudo (planilha e cópia) e apagar a conta (RF-38). Ligada na vitrine, no menu e em "Minha conta". | S2-1 (7), S2-2 (7), S2-5 (3), S2-6 (6), S2-7 (9, reprovou), S2-9 (12), S2-10 (9) | **P0** |

## Decisões e tensões

**D1. Criptografia versus recuperação (S10).**
- A criptografia de ponta a ponta trouxe de volta os céticos técnicos.
- A frase de recuperação de 12 palavras assustou 7 de 16 personas.
- Para quem tem como maior medo perder os dados, "perdi o celular e a frase, perdi tudo para sempre" piora o problema.
- **Proposta:** criptografia com recuperação por uma pessoa de confiança ou por um segundo aparelho, ou a frase guardada automaticamente no Google Drive ou iCloud da própria pessoa. A frase de 12 palavras não deve ser o único caminho.

**D2. Rastro versus vigilância (S9).**
- Sócios, o contador e a mãe que recebe pensão querem um histórico que ninguém consiga apagar.
- As famílias têm medo de que "vigiar demais vire tribunal".
- **Proposta:** histórico completo no Negócio (RF-46) e leve em casa (RF-47).

**D3. Parte privada (S9).**
- Seis personas escondem dívidas de quem divide o dinheiro com elas.
- A assistente social alertou que um orçamento compartilhado sem parte privada pode virar ferramenta de controle de mulheres que escondem o benefício do companheiro.
- **Proposta:** a parte "só minha" (RF-44) vem antes de liberar qualquer compartilhamento (RF-45).

**D4. Regra 50/20/30 (S1, S3).** Foi rejeitada como padrão pelo público de baixa renda. Fica como sugestão opcional (RF-09).

**D5. Canal de aviso (S7).** As pessoas pedem WhatsApp, mas isso exige servidor e API paga. Sem servidor, dá para começar pelo lembrete na agenda (RF-29) e pela notificação local (RF-30).

**D6. Conta opcional (S10).** Quatro de 16 personas não criariam conta em nenhuma versão: idosas que dependem dos filhos e quem já caiu em golpe. O caminho sem conta continua sendo um caminho de primeira classe (RNF-09).

**D7. Revisão externa versus auditoria interna (série 2).**
- Em 2026-11-28, a revisão externa (RNF-11) foi trocada pela auditoria interna.
- A S2-7 reprovou por isso (9 de 16), e a S2-9 pediu revisão antes do compartilhamento (12 de 16).
- **Proposta:** uma revisão de 2ª parte (um professor ou colega), com um resumo assinado de uma página, antes de abrir o compartilhamento. **Decisão do responsável.**
- **2026-12-05:** o responsável decidiu fazer o compartilhamento (passo 8) primeiro e a revisão depois. A página "Quem responde" e a tela "Dividir com alguém" dizem que ninguém de fora revisou. Pontos para a revisão: quem é tirado do espaço continua com a chave antiga (a chave do espaço não é trocada); o código do convite vai na mensagem do WhatsApp; numa junção (os dois lados mudaram), um lançamento apagado no negócio pode voltar, como na cópia.
- **2026-12-05 (depois), opção C escolhida:** corrigir os três pontos antes e só então chamar a revisão de 2ª parte. Feito:
  - **Troca de chave:** cada participante tem um par de chaves próprio. Quando alguém sai, é tirado ou apaga a conta, o banco marca o espaço (gatilho `space_member_left`) e apaga os convites abertos; na próxima sincronização, o dono cria uma chave nova, tranca os dados com ela e a entrega trancada só para quem ficou. Gravar com a chave velha é recusado (`key_epoch`). No negócio, as chaves antigas ficam dentro dos dados, para abrir o histórico e as vendas do caixa que já estavam no caminho, e o caixa ganha uma chave pública nova. Quem entrou antes disso ganha o par de chaves na primeira sincronização; quem não tiver par na hora da troca perde a chave e precisa de convite novo.
  - **Código fora do link:** o link do WhatsApp leva só o id do convite. O código (60 bits, PBKDF2) aparece na tela de quem convida, para ser dito por telefone ou pessoalmente, e quem recebe o digita. Links antigos com o código ainda abrem.
  - **Apagados que não voltam:** a junção do negócio lembra os ids da última sincronização. O que estava lá e sumiu de um lado foi apagado e sai; o que é novo entra; um período apagado de um lado continua se o outro lançou algo novo nele. A cópia pessoal (`sync.js`) continua juntando tudo, porque é a mesma pessoa em dois aparelhos.
  - Testes: `server/spaces.test.js` (servidor) e `src/utils/spaces.flow.test.js` (três aparelhos, de ponta a ponta, com o Postgres do Docker).
  - **Falta:** a revisão de 2ª parte (um colega ou professor) e o resumo assinado. O dividir continua desligado nos "Recursos em teste".

**D8. DAS (série 2). Decidido pelo responsável em 2026-12-04: volta (RF-64).**
- O RF-22 foi descartado em 2026-11-28, mas a S2-6 e a S2-10 pedem de volta (os 5 ligados a negócio na S2-10).
- **Decisão:** o DAS volta com uma área no Negócio que mostra, mês a mês, quais foram pagos, quais estão a vencer e quais estão atrasados, com filtro, no mesmo jeito do painel "Contas a pagar". Sem calcular valor nem multa.

**D9. Oferecer, não ligar (série 2).**
- A cópia, o PIN e os lembretes vêm desligados, por privacidade, e quem mais precisa não os acha.
- **Proposta:** o app oferece cada um uma vez, com "Agora não" (RF-54). Assim a escolha continua com a pessoa.
- **Feito em 2026-12-04 com uma regra provisória:** depois do "Agora não", o app não perguntava de novo.
- **Decidido pelo responsável em 2026-12-05:** depois do "Agora não", o app oferece de novo a cada 30 dias, contados por oferta (PIN, cópia e lembrete), até a pessoa aceitar. Continua uma oferta nova por dia, no máximo (`src/utils/offers.js`).

## Ordem de entrega sugerida

As fases A a C não dependem de servidor e atacam os problemas medidos nas simulações 6, 7 e 8. As fases D e E dependem da decisão de construir o servidor, que a S10 aprovou com ressalvas.

| Fase | O que entra | Por quê |
|---|---|---|
| **A. Ajustes rápidos, sem servidor** | RF-01, RF-02, RF-03, RF-04, RF-05, RF-06, RF-11, RF-29, RF-33, RF-34, RNF-02, RNF-03, RNF-04, RNF-05, RNF-06 | baratos; atacam o primeiro uso (S6, S8) e o abandono no dia 1º (S7) |
| **B. PWA** | RNF-01, RF-30, instalação na tela inicial | resolve "sem internet" e "não avisa nada" nas 6 simulações em que aparecem |
| **C. Lançar mais fácil e Negócio** | RF-12, RF-13, RF-14, RF-15, RF-20, RF-22, RF-23, RF-36, RF-35, RF-32 | digitar tudo à mão foi o bloqueio da S1; o Negócio só foi aprovado pelo fiado (S4) |
| **D. Conta (servidor)** | antes: RNF-10, RNF-11, RNF-12; depois: RF-39, RF-40, RF-41, RF-42, RF-43, RF-31 | aprovado na S10, mas com as garantias como condição |
| **E. Uso compartilhado e atualização dos documentos** | RF-44, depois RF-45, RF-46, RF-47, RF-48, RF-19, RF-49; por fim, atualizar `README.md`, `Gia do projeto.md`, a página "Sobre e privacidade" (`AboutPage.jsx`) e este documento (marcar cada requisito como feito, adiado ou descartado) | reprovado na S9 do jeito que o site é hoje, então a parte privada vem primeiro; a documentação precisa refletir o que foi entregue nas fases A a E |

## Situação em 2026-11-29

Fases A, B e C entregues. Da fase D, a conta com cópia criptografada, o login, exportar e apagar a conta e a pessoa de confiança (recuperação) estão no ar em https://budget-app-vite-chi.vercel.app (merge na `main` em 2026-11-28). Da fase E, os documentos foram atualizados; o uso compartilhado (RF-44 a RF-48) precisa de um plano próprio, pelas decisões D2 e D3.

| Situação | Requisitos |
|---|---|
| **Feito** | RF-01, RF-02, RF-03, RF-04, RF-05, RF-06, RF-11, RF-12, RF-14, RF-15, RF-19, RF-23, RF-28, RF-29, RF-30, RF-32, RF-33, RF-34, RF-35, RF-36; RNF-01, RNF-02, RNF-03, RNF-04, RNF-05, RNF-06, RNF-07 (testado pelo responsável com TalkBack e VoiceOver em 2026-11-28), RNF-08 (cerca de 293 KB compactados), RNF-10 (nome, cidade Lagoa de Itaenga-PE, e-mail, Política e Termos), RNF-14, RNF-15 (instalável como PWA; o responsável é a pessoa física, sem MEI ou CNPJ, e o suporte é o e-mail do DPO, por decisão de 2026-11-28) |
| **Parcial** | RF-49 (o resumo da semana vai em texto pelo WhatsApp; o link só de leitura depende de servidor); RNF-12 (aviso na página Sobre, nas páginas legais e no fim de todo e-mail da conta) |
| **Feito com servidor (2026-11-28)** | RF-39 (conta com cópia automática criptografada e o mesmo conteúdo em vários aparelhos), RF-41 (baixar tudo e apagar a conta, visíveis antes de criar), RF-42 (ao ligar a cópia, sobe o que já estava no aparelho) |
| **Parcial com servidor (2026-11-28)** | RF-43 (pessoa de confiança guarda um código que destrava a cópia; "ver os gastos de longe" depende do compartilhamento, RF-45) |
| **Parcial com servidor** | (nenhum: o RF-40 ficou completo em 2026-12-05, com o código por e-mail) |
| **Adiado: depende de servidor** | RF-31 (exige a API paga do WhatsApp) |
| **Substituído por decisão do responsável** | RNF-09 (login passou a ser exigido em 2026-11-28); RNF-11 em parte (2026-11-28): a criptografia de ponta a ponta com código de recuperação e o código aberto estão feitos, mas a "revisão externa antes do lançamento" foi trocada pelo modelo do Formandos. Ficam a auditoria interna com relatório publicado (`docs/auditoria-direitos/relatorios/`) e a revisão de 2ª ou 3ª parte nos casos de certificação, disputa ou incidente, cobrança ou compartilhamento. Atenção: na S10, 8 de 16 personas condicionaram a adesão à revisão externa |
| **Descartado pelo responsável (2026-11-28)** | RF-13 (botão "Ouvir": foi feito e retirado), RF-20 (importar relatórios das maquininhas), RF-22 (painel e avisos do DAS do MEI: foi feito e retirado; o relatório do ano continua) |
| **Pendente: fora das fases A a E** | RF-08 (vídeo com Libras: precisa de gravação e de intérprete, não é código), RF-37 (a ordem está em "Próximos passos (atualizados em 2026-12-04)") |
| **Feito em 2026-12-04 (série 2)** | RF-52 (o PIN tranca de novo depois de 1 minuto fora, com opção de na hora ou 5 minutos), RF-53 (avisos e lembretes da agenda sem nome nem valor por padrão), RNF-16 (o mesmo texto em "Sobre e privacidade", dentro do app, e na página pública `/quem-responde`, para quem ainda não entrou; absorve RF-38 e RNF-13), RF-54 (oferece o PIN no primeiro uso, a cópia depois do primeiro lançamento e o lembrete diário na agenda no dia seguinte, uma oferta nova por dia; "Agora não" oferece de novo depois de 30 dias, decisão D9 de 2026-12-05; a regra de onde guardar o código, do RF-37, foi para a tela do código), RF-55 (aviso "Sua conta tem uma cópia guardada" num aparelho novo) |
| **Feito em 2026-12-05** | RF-09 (seis tipos da vida real, sem limite por padrão; limite opcional, até 100% no total; palpite do tipo pela palavra no lançamento rápido; quem já usava mantém os tipos de antes), RF-58 (tela do mês com "Sobra no mês" em cima, "Depois de pagar o que falta" só quando há conta pendente, uma linha por tipo, tipos vazios numa linha só e extrato, dividir e lembretes no "Mais") |, RF-40 (código de 6 números no e-mail para entrar sem senha, só em conta existente, válido por 10 minutos, 5 tentativas, guardado embaralhado) e RF-07 ("Ver um exemplo antes, sem criar conta" na vitrine: mês e negócio de mentira, só num aparelho sem lançamentos e sem conta; apagado ao sair, ao abrir a tela de entrar e ao entrar numa conta); RF-56 ("Quanto você gastou nesses dias?" no mês de hoje quando faltam 2 dias ou mais de anotação; conta fixa e parcela não contam; um total só, que entra como "Gastos de 12 a 14/12"; "Pular" vale até o fim daquele intervalo) e RF-57 (retrato do mês que passou nos 10 primeiros dias, até fechar, com o tipo mais alto e o mês anterior, em tom sem culpa; botão do WhatsApp e item no "Mais" da tela do mês); RF-64 (DAS mês a mês: aba "DAS" com uma linha por competência, vencimento no dia 20 do mês seguinte, "Pago em", "Vence em" e "Atrasado desde", filtro Todos / Pagos / A vencer / Atrasados, resumo no topo, "Já paguei" com data e "Desfazer", mês de início escolhido, link para o PGMEI, lembrete na agenda e avisos neutros; sem cálculo), RF-59 ("Retirei para casa" fora dos gastos em todas as contas, "Ficou no negócio", "Gastei hoje" no fechar o dia e a lista "O que falta para o lucro ser real"), RF-61 (fiado pago em partes e encomenda com sinal; cobrança, totais e avisos usam só o que falta), RF-25 (teto do MEI de R$ 81.000, proporcional no ano de abertura, aviso a partir de 80% e acima de 100% e 120%; tipo do MEI e faturamento por comércio e serviço para a DASN-SIMEI) e RF-60 (taxa da maquininha guardada uma vez e lançada como gasto no fechar o dia). Os ajustes do Negócio ficam na chave `businessSettings`, que entra na cópia automática e na cópia de segurança; RF-17 (metas: quanto falta e em que mês chega, pelo plano mensal ou pelo ritmo; "Guardei" pode anotar também no mês, em "Guardar", e o "Desfazer" tira dos dois lugares; chave `goals` na cópia automática e na de segurança; a comparação entre meses fica no retrato do mês, RF-57), RF-21 (BB com entrada e saída e linhas de saldo, Itaú sem cabeçalho, OFX de qualquer banco e o passo a passo por banco na tela) e RF-62 (planilha salva como CSV com data, descrição e valor); uso compartilhado, passo 8, sem a revisão de fora (D7): RF-44 (cada gasto da casa é "Só meu" por padrão; "Quem vê: Dividido com …" ao anotar ou editar; o que é só meu nunca sai do aparelho), RF-45 (casa ou negócio dividido por convite no WhatsApp, que diz antes o papel e o que a pessoa vai ver; vale 7 dias e uma vez só; a parte dividida sobe trancada com uma chave do espaço que o servidor não lê; exige a cópia ligada; sair não avisa ninguém), RF-46 (histórico do negócio de quem lançou, mudou e apagou, igual para todos e sem rota para apagar), RF-47 (em casa, aba "Dividido na casa" com o nome pequeno de quem lançou, sem placar e sem histórico de exclusões) e RF-48 (caixa só manda vendas trancadas com a chave pública do negócio; não lê dados, histórico nem a lista de pessoas). Também: oferta do PIN ao dividir, e a página "Quem responde" e a Política de Privacidade (versão 1.1) falam da parte dividida. Itens que tinham ficado para depois: RF-10 ("O que entrou no mês" com várias fontes e o dia do pagamento), RF-16 ("Dá para gastar R$ X por dia até o dia N"), RF-18 ("Ajudei ou emprestei": entra como gasto e o que volta diminui o gasto; sem cobrar), RF-63 ("Dívidas": juros mais alto primeiro, o que sobra de uma vai para a próxima, mês em que cada uma acaba, aviso quando os juros passam do que se paga; guardadas na chave `goals`), RF-24 ("Quem atendeu" e gorjeta na venda; comissão em % por pessoa, anotada como gasto com um toque; a gorjeta não entra nas vendas), RF-26 (venda no cartão em 2 a 12 vezes; "Cartão parcelado: quanto ainda vai cair" mês a mês em "Quem me deve"), RF-27 ("Semana a semana", de segunda a domingo, sem a retirada), RF-50 (papel "contador" no negócio dividido: lê períodos, lucro e histórico e baixa a planilha; o servidor recusa qualquer gravação) e RF-51 (histórico do negócio e gastos divididos da casa em planilha e em PDF, com data, hora e quem lançou) |
| **Novos da série 2 (2026-12-04), pendentes** | nenhum |
| **Removido no enxugamento (2026-12-05)** | RF-17 (metas), RF-18 ("Ajudei ou emprestei"), RF-19 ("quem pagou" e o acerto do mês, com os lembretes de contas fixas na agenda) e RF-63 (dívidas; a compra parcelada "3 de 12" continua no mês). Foram feitos e saíram a pedido do responsável; o código fica no git. Ver `docs/analise-essencia.md` |
| **Congelado nos "Recursos em teste" (2026-12-05)** | RF-24, RF-26, RF-27 e o dividir por convite (RF-44 a RF-48, RF-50, RF-51). Existem no código, mas só aparecem com o interruptor ligado em "Sobre e privacidade"; quem já dividia algo continua sincronizando |

**Mudança de decisão (2026-11-28):** o responsável decidiu exigir login para usar o app (`/dashboard`). Isso substitui o RNF-09 ("a conta nunca é obrigatória") e a decisão D6. A S10 tinha apontado que 4 de 16 personas não criariam conta em nenhuma versão, então vale medir quantas pessoas desistem na tela de entrar. Os lançamentos continuam guardados no aparelho e o app continua abrindo sem internet para quem já entrou.

**Também concluídos em 2026-11-29:**
- O plano de deploy, etapas 0 a 8 (`docs/plano-deploy.md`).
- As 3 etapas de design no modelo do Formandos (`docs/DESIGN.md`).
- O ciclo 1 da auditoria interna, com os 8 itens conformes (`docs/auditoria-direitos/relatorios/`). Aceite da direção assinado em 2026-12-05.
- O backup diário do Neon, com restauração testada.

A partir de 2026-11-29, o trabalho fica só na branch `docker-local` (e nas branches que saem dela), sem prévia na Vercel. A `main` é a produção e só recebe merge quando o responsável pede. O último foi em 2026-12-05 (`29db784`, com o redesenho "A cédula" e o enxugamento): desde então, produção e `docker-local` estão iguais.

### Próximos passos (atualizados em 2026-12-04, depois da série 2)

A série 2 (10 simulações na versão de produção) substituiu a lista de 2026-11-29. A comparação com a série 1 está em `docs/simulacoes/levantamento-series-1-e-2.md`.

| # | O que entra | Por quê |
|---|---|---|
| 1 | ~~**Segurança do celular dividido:** RF-52, RF-53~~ **feito em 2026-12-04** | Risco R-09 (alto); barato |
| 2 | ~~**RNF-16** (quem responde e como levar tudo embora), com RF-38 e RNF-13 dentro~~ **feito em 2026-12-04**; falta a **decisão D7** (revisão de 2ª parte), adiada pelo responsável | Em 7 das 10 simulações; reprovou a S2-7 |
| 3 | ~~**Oferecer o que protege:** RF-54 (com RF-37), RF-55~~ **feito em 2026-12-04**, com "Agora não" voltando a cada 30 dias (D9, decidida em 2026-12-05) | O PIN, a cópia e os lembretes existem, mas quem mais precisa não os acha |
| 4 | ~~**A porta e a primeira tela:** RF-07, RF-09, RF-58, RF-40 (código por e-mail)~~ **feito em 2026-12-05** | 6 desistem na vitrine (S2-2); o 50/20/30 "não diz nada" (S2-3) |
| 5 | ~~**Hábito:** RF-56, RF-57~~ **feito em 2026-12-05** | Só 1 de 16 anotou com regularidade (S2-5) |
| 6 | ~~**Negócio:** RF-64 (DAS mês a mês), RF-59, RF-61, RF-25, RF-60~~ **feito em 2026-12-05** | Os 16 donos de negócio da S2-6 duvidaram do lucro |
| 7 | ~~**Metas e dados de fora:** RF-17, RF-21, RF-62~~ **feito em 2026-12-05** | São os itens mais aceitos da S2-10, mas não decidem a adesão |
| 8 | ~~**Uso compartilhado:** RF-44 a RF-48, com "Só minha" como padrão em casa, depois dos passos 1 e 2~~ **feito em 2026-12-05, revisão de fora depois (D7)** | S2-9 aprovou a proposta por 1 voto; só 5 dividiriam de fato |
| 9 | **Validação com pessoas reais** (seção abaixo), em paralelo a tudo; kit pronto em `docs/validacao/roteiro.md` (2026-12-05) | Nenhum teste foi feito |

**Ficam para depois:** ~~RF-10, RF-16, RF-18, RF-24, RF-26, RF-27, RF-63, RF-50, RF-51~~ (feitos em 2026-12-05). Continuam fora: RF-08 (vídeo com Libras, que precisa de gravação e intérprete), RF-31 (API paga do WhatsApp) e o link só de leitura do RF-49 (o resumo em texto já existe; o contador do RF-50 cobre a leitura por quem tem conta).

Limites conhecidos do que foi entregue:
- Sem HTTPS (por exemplo, aberto pelo IP da rede), o navegador desliga o modo sem internet, os avisos, a cópia com senha, o PIN e a cópia automática. No endereço publicado (Vercel) tudo funciona.
- Com o site fechado, os avisos só chegam no Chrome do Android com o site instalado, cerca de uma vez por dia (Periodic Background Sync). Nos outros casos, aparecem ao abrir o site; o lembrete na agenda (RF-29) cobre o resto.
- O PIN impede abrir o site no aparelho, mas não criptografa os dados guardados no navegador.

## O que validar com pessoas reais

**Kit pronto (2026-12-05):** `docs/validacao/roteiro.md` traz, para cada teste, quem chamar, as tarefas uma por vez, o que conta como "conseguiu", o que as simulações previram, o consentimento, a mensagem de convite, a ficha de observação e a tabela de resultados. Desde o merge de 2026-12-05, a produção é igual à `docker-local`, já enxuta. Os testes ficam para depois do lançamento (decisão de 2026-12-05) e devem usar o app enxuto.

0. **Nota da série 2 (2026-12-04):** as 20 simulações (320 personas) ainda não foram confirmadas por nenhuma pessoa real. Os testes 1, 2, 4 e 5 continuam os mais importantes, e entram dois novos (10 e 11).
1. **Primeiro uso:** 5 pessoas acima de 60 anos e 5 que leem pouco tentam lançar um gasto sozinhas, antes e depois da fase A. Na S8, nenhum dos 4 idosos conseguiu.
2. **Retenção:** quantas pessoas continuam usando depois de 30 dias com o lembrete na agenda (RF-29) e com notificação (RF-30). Na S7, 14 de 16 pararam antes de completar o mês.
3. **Ligar a cópia:** a conta passou a ser exigida (2026-11-28). Agora a medida é quantas pessoas aceitam ligar a cópia quando o app oferece (RF-54) e como guardam o código de recuperação. Na S2-8, só 8 de 16 ligariam.
4. **Recuperação da conta:** num aparelho novo, trazer os lançamentos de volta com o código de recuperação ou com a pessoa de confiança (RF-43), testando com pessoas acima de 50 anos.
5. **Casais e sócios:** o dividir já existe (passo 8). Entrevistar os dois lados, separadamente, antes de usar; depois medir quantos lançamentos vão para o lado errado e se continuam dividindo depois de uma semana. Fazer depois da decisão sobre a revisão de fora (D7).
6. **Violência patrimonial:** conversar com assistentes sociais reais sobre o risco do orçamento compartilhado.
7. ~~**Maquininhas:**~~ descartado (RF-20 saiu do planejamento em 2026-11-28).
8. **Leitor de tela e contraste:** TalkBack e VoiceOver testados pelo responsável em 2026-11-28; contraste medido com `npm run contrast` (96 pares de cores, WCAG AA nos dois temas, todos passam em 2026-12-06); falta testar com quem usa leitor de tela no dia a dia (depois do lançamento).
9. **Custo do servidor:** quanto custa manter o serviço grátis para mil usuários com cópia diária, e quem faria a revisão de segurança.
10. **Celular dividido (S2-4):** com 3 pessoas que dividem o celular, conferir se o PIN e os avisos neutros (RF-52, RF-53) bastam. Fazer junto do teste 6.
11. **O que já existe e não é visto (S2-10):** num celular simples e cheio, sem ajuda, abrir o app no modo avião, criar o lembrete na agenda e lançar um gasto pelo microfone.

## Limitações

- As 160 personas foram geradas e interpretadas por um modelo de linguagem. Elas tendem a ser coerentes demais e a aceitar recursos descritos no papel.
- A S6 teve viés de roteiro, que foi corrigido a partir da S8, revelando uma tela por vez. A S10 avaliou uma proposta que ainda não existe.
- As barreiras sensoriais da S8 (catarata, TalkBack, tremor, dislexia, Libras) foram imitadas. A direção das queixas é plausível, mas a intensidade não é confiável.
- A contagem de personas por requisito é aproximada e vem de perguntas diferentes em cada simulação.
