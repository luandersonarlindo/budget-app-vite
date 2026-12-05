# O app ainda é o que deveria ser? Análise do que entrou desde as simulações

2026-12-05 · cobre tudo o que entrou de 2026-11-17 (primeira simulação) até hoje: série 1, série 2 e os itens que tinham ficado para depois

## A essência

Antes das simulações, o app tinha duas perguntas:

- **Casa:** "quanto entra, quanto gastei, quanto sobra".
- **Negócio:** "quanto vendi, quanto gastei, quanto lucrei".

As simulações acrescentaram **quem** usa: pessoas com renda baixa ou variável, idosos, quem lê pouco e o MEI informal. Acrescentaram também **o que impede** essas pessoas de usar: perder os dados, esquecer de anotar, não entender a tela e precisar de internet.

A régua desta análise é esta: **uma função vale o espaço que ocupa se ajuda essa pessoa a responder uma das duas perguntas, ou remove um desses quatro bloqueios.** Fora disso, é acessório.

## O tamanho do que aconteceu

| | Antes (até 16/11) | Hoje |
|---|---|---|
| Linhas de código (sem testes) | 3.606 | 16.545 (**4,6×**) |
| Arquivos de código | 40 | 169 |
| Requisitos | 0 | 64 RF e 16 RNF |
| Pessoas reais que testaram | 0 | **0** |

O último número é o que mais pesa. **Tudo** o que entrou se baseia em personas simuladas. Os itens mais recentes têm a base mais fraca: 1 a 3 personas cada.

- RF-24: 2 personas.
- RF-26: 1 a 2.
- RF-27: 2.
- RF-50: 3.
- RF-51: 2.
- RF-63: 3.

O próprio levantamento da série 2 já avisava. Na S2-10, **nenhum** dos itens pendentes chegou a 8 "muito", e eles "não decidem a adesão". Na S2-3, **15 de 16** acharam a tela do mês cheia demais. Mesmo assim, os itens foram feitos. A sensação de "verboso" tem fundamento nos próprios dados.

## Onde o excesso aparece na tela

- **Lista de meses:** 5 botões no topo: Novo mês, Categorias, Metas, Dívidas e Cópia.
- **"Mais" da tela do mês:** 6 itens, entre eles "O que entrou no mês", "Ajudei ou emprestei", "Dividir as contas" e "Lembretes".
- **Negócio:** 5 abas na lista (Períodos, Quem me deve, DAS, Gráficos, Histórico) e mais 3 dentro do período. "Resumo e lucro" sozinho tem 5 blocos: resumo, o que falta para o lucro ser real, quem atendeu, semana a semana e lucro por produto.
- **Formulário de venda:** até 14 campos. Com "Mais detalhes" fechado, ainda aparecem 7: o que foi, valor, data, produto, custo, fiado e tipo.
- **Minha conta:** 7 cartões.

### Coisas repetidas: a mesma ideia em dois ou três lugares

| Ideia | Onde está hoje |
|---|---|
| Dívida | Compra parcelada ("3 de 12"), o tipo "Dívidas e parcelas" e a tela "Dívidas" (RF-63) |
| Dividir com outra pessoa | "Dividir as contas com alguém" (RF-19, num celular só) e "Dividir com alguém" (RF-44 a 48, por convite). Dois recursos com quase o mesmo nome |
| Não perder os dados | "Salvar cópia" (arquivo), "Cópia automática" (conta) e "Baixar planilha". Mais o "Cópia e planilha" separado em cada módulo |
| Lembrar de anotar | Lembrete na agenda, avisos do app, resumo da semana no WhatsApp, retrato do mês e "Quanto gastou nesses dias?" |
| Lançar venda | Lançamento rápido, "Adicionar venda", "Fechar o dia" e as vendas do caixa |
| Quanto entra | Valor do mês na primeira tela e "O que entrou no mês" com fontes |

## Função por função

Os veredictos:

- **Núcleo:** fica à vista.
- **Apoio:** fica, mas só aparece quando a pessoa precisa ou pede.
- **Juntar:** existe em outro lugar e deve virar uma coisa só.
- **Congelar:** sai da tela até uma pessoa real pedir; o código fica guardado.
- **Tirar:** sai do app.

### Dinheiro de casa

| Função | Base | Veredicto | Por quê |
|---|---|---|---|
| Primeira tela "Quanto entra?" (RF-01), lançamento rápido e voz (RF-12) | S6, S8: 11 a 14 | **Núcleo** | É a essência |
| Tipos da vida real (RF-09) e tela do mês enxuta (RF-58) | S2-3: 14 e 15 | **Núcleo** | Tornou a pergunta principal legível |
| Contas a pagar, conta fixa e mês novo automático (RF-11) | S7: 14 | **Núcleo** | É o que faz a pessoa voltar |
| Compra parcelada (RF-15) | S3: 6 a 13 | **Núcleo** | A maior dívida real de quem ganha pouco é o carnê e o cartão |
| "Quanto você gastou nesses dias?" (RF-56) | S2-5: 15 | **Núcleo** | Barata e resolve o abandono |
| "Dá para gastar R$ X por dia" (RF-16) | S3: 3 | **Núcleo, como frase** | É uma linha só e responde "quanto sobra" de outro jeito. Não precisa de mais nada |
| Retrato do mês (RF-57) | S2-5: 7 | Apoio | Aparece sozinho na virada do mês. Pode continuar assim |
| Metas (RF-17) | S2-10: 4 "muito" | Apoio | Sai do topo e vai para o "Mais", ou aparece só quando o tipo "Guardar" tem lançamento |
| Dívidas com juros (RF-63) | S2-1: 3 | **Juntar** com a compra parcelada | Hoje são duas telas para a mesma dívida. Basta uma: a parcela pode ter juros opcional, e a lista "qual pagar primeiro" aparece quando houver duas ou mais dívidas |
| "O que entrou no mês" com fontes (RF-10) | S3: 4 | **Juntar** com a primeira tela | Ficar escondido atrás de "Entrou R$ …" já está certo. Tirar do "Mais" |
| "Ajudei ou emprestei" (RF-18) | S3: 1 a 3 | **Tirar** ou virar marca | É um gasto comum. No máximo, uma marca "emprestei" no próprio gasto, sem tela própria |
| "Dividir as contas com alguém" (RF-19, um celular) | S9: 5 | **Juntar** com o dividir por convite, ou tirar | Dois "dividir" confundem justo quem lê pouco |
| Importar extrato BB, Itaú, OFX e planilha (RF-21, RF-62) | S2-10: 3 a 4 | Apoio | Útil para quem tem banco digital. Um item só no "Mais" já basta |
| Vídeo com Libras (RF-08) | S6, S8 | Fora do código | Depende de gravação |

### Meu negócio

| Função | Base | Veredicto | Por quê |
|---|---|---|---|
| Fiado e "Cobrar" (RF-23 e anteriores) | S4, S7: o mais elogiado | **Núcleo** | É o que faz o negócio ser aprovado |
| Fechar o dia (RF-14) | S4: 5 | **Núcleo** | É o jeito real de anotar |
| Lucro de verdade: retirada para casa (RF-59) | S2-6: 13 a 16 | **Núcleo** | Os 16 duvidavam do número |
| Fiado em partes e sinal (RF-61) | S2-6, S2-9, S2-10 | **Núcleo** | Está dentro do fiado e não ocupa espaço próprio |
| Taxa da maquininha (RF-60) | S2-6: 3 | Apoio | Já está escondida no "Fechar o dia" |
| DAS mês a mês (RF-64), teto do MEI (RF-25) e relatório do ano | S2-6, S2-10 | Apoio, **só para MEI** | Hoje aparecem para todo mundo. Basta perguntar "Você é MEI?" uma vez; quem não é, não vê a aba DAS nem o teto |
| Produto, custo e lucro por produto (RF-23) | S4: 6 | Apoio | Os dois campos poderiam ir para "Mais detalhes" |
| Tipo comércio ou serviço (RF-25) | S2: 2 | Apoio | Só aparece para quem marcou "ambos". Pode continuar assim |
| Gráficos e Pareto (originais) | nenhuma | **Simplificar** | "Pareto" e duas abas de gráfico não falam com a persona. Bastam duas listas: "de onde vem mais dinheiro" e "para onde vai" |
| Semana a semana (RF-27) | S2: 2 | **Juntar** com os gráficos ou **tirar** | É um quinto bloco no resumo |
| Quem atendeu, comissão e gorjeta (RF-24) | S4: 2 | **Congelar** | Atende um nicho (salão, barbearia) e já soma 3 campos e um painel |
| Cartão parcelado: quanto cai por mês (RF-26) | S4: 1 a 2 | **Congelar** | É um quarto bloco em "Quem me deve" |

### Dividir (passo 8 e o que veio depois)

| Função | Base | Veredicto | Por quê |
|---|---|---|---|
| Casa dividida com "Só meu" por padrão (RF-44, RF-45, RF-47) | S2-9: só 5 de 16 dividiriam de fato | **Congelar até o teste 5 com pessoas reais e a revisão D7** | É a parte mais cara do app: criptografia, convites, papéis, histórico e uma área de risco (violência patrimonial). Até agora, nenhuma revisão de fora nem nenhuma pessoa real |
| Negócio com sócio e histórico (RF-46) | S9: 6 | Mesmo caso | |
| Caixa (RF-48), contador (RF-50) e prova em PDF (RF-51) | 2 a 4 cada | **Congelar primeiro** | Três papéis a mais em cima de uma base ainda não validada |

### Proteção e confiança

| Função | Veredicto | Por quê |
|---|---|---|
| Funcionar sem internet (RNF-01), conta opcional e cópia automática (RF-39 e seguintes) | **Núcleo** | Remove o bloqueio número 1, perder os dados |
| PIN que tranca de novo e avisos neutros (RF-36, RF-52, RF-53) | **Núcleo** | É segurança, não gosto. Ocupa pouco: é oferecido uma vez. A saída rápida saiu em 2026-12-05, por decisão do responsável |
| Oferecer o que protege, uma vez (RF-54) e celular novo (RF-55) | **Núcleo** | É um cartão por vez |
| "Quem responde" (RNF-16), privacidade e termos | **Núcleo** | Ficam fora do caminho, na página "Sobre" |
| Três formas de cópia (arquivo, automática e planilha) | **Juntar** | Para quem tem conta, a cópia automática basta. O arquivo e a planilha podem virar um item só: "Levar meus dados" |

## Proposta

1. **Uma regra para o que entra daqui para a frente:** uma função nova só entra se **o responsável decidir**, pelo próprio uso do app, ou se for um risco de segurança. Simulação, sozinha, não basta. E cada função nova ou fica no "Mais", ou tira outra da tela. (Decidido em 2026-12-05: o app ainda não foi lançado e só o responsável tem acesso, então os testes com pessoas reais ficam para depois do lançamento.)
2. **Enxugar antes de seguir.** Sem apagar o código, que fica no git:
   - **Congelar** RF-24, RF-26, RF-27, RF-48, RF-50 e RF-51. Em vez de apagar, pode ser um interruptor "recursos em teste" desligado.
   - **Juntar:**
     - Dívidas com a compra parcelada.
     - Os dois "dividir".
     - As três cópias.
     - "O que entrou" com a primeira tela.
   - **Tirar a tela** do "Ajudei ou emprestei".
   - **Mostrar DAS e teto** só para quem disser que é MEI.
   - **Trocar** Pareto e gráficos por duas listas simples.
3. **Decidir o dividir inteiro** (casa e negócio) junto com o D7. O mais simples é deixá-lo desligado na produção até haver revisão de fora e o teste 5 com casais reais.
4. **Testes com pessoas reais: depois do lançamento.** Quando forem feitos, que seja com o app enxuto: testar o app cheio mediria o excesso, não a ideia.

Se tudo isso for feito, o caminho principal fica assim:

- **Casa:** quanto entra, anotar, sobra, contas e parcelas.
- **Negócio:** fechar o dia, fiado e lucro.

O resto aparece só para quem precisa.

## Aplicado em 2026-12-05 (commit `afc4835`)

- **Interruptor "Recursos em teste"**, em "Sobre e privacidade", desligado por padrão. Ele esconde:
  - dividir por convite: casa, sócio, caixa, contador e prova em PDF;
  - comissão e gorjeta;
  - cartão parcelado;
  - semana a semana.

  Quem já divide algo continua sincronizando.
- **Casa:**
  - o topo da lista tem só "Novo mês" e "Mais" (com dívidas e parcelas, metas e tipos de gasto);
  - "Dívidas e parcelas" é uma tela só, e a ordem "qual pagar primeiro" só aparece com 2 ou mais dívidas;
  - "Ajudei ou emprestei" saiu;
  - "O que entrou" abre só pelo "Entrou R$ …".
- **Negócio:**
  - pergunta uma vez "Você é MEI?", e DAS, teto e relatório do ano só aparecem para quem é;
  - o Pareto, os gráficos de evolução e a pizza viraram duas listas ("de onde vem" e "para onde vai");
  - a biblioteca de gráficos saiu do app.
  - **Revisto em 2026-12-05:** o responsável lembrou que o gráfico se entende "batendo o olho". O erro era o jargão (Pareto) e a aba separada, não o gráfico. Voltaram como barras simples dentro das telas (ver `docs/DESIGN.md`, Gráficos).
- **Dados num lugar só:** a cópia e as duas planilhas ficam em "Sobre e privacidade". Os menus "Cópia e planilha" dos módulos saíram, e uma cópia antiga de um módulo só ainda pode ser juntada.
- **O que não mudou:** os dois "dividir" continuam com nomes diferentes. O do mês ("Dividir as contas e lembretes") fica à vista; o por convite fica nos recursos em teste.

## Removido depois, a pedido do responsável (2026-12-05)

- **Metas (RF-17):** a tela saiu, e as metas não vão mais na cópia nem na sincronia.
- **Dívidas e parcelas (RF-63):** a tela saiu. A compra parcelada ("3 de 12") continua no mês, na aba "Contas e parcelas".
- **Dividir e lembrar:** saíram o "quem pagou" e o acerto (RF-19) e os lembretes de contas fixas na agenda.
  - Continuam o lembrete diário de anotar e os avisos do app.
  - O botão dos avisos foi para "Sobre e privacidade".
  - Com isso, o "dividir" do mês sumiu, e o único dividir que sobra é o por convite, nos recursos em teste.
