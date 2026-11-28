# Simulação de usuários do Budget App — simulação 3: Orçamento pessoal [especulação]

2026-11-19 · 16 personas novas · foco: módulo Orçamentos (pessoa física) · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: REPROVADO

Condição de parada (texto exato do pré-compromisso):

> "Se metade das pessoas físicas rejeitar a proposta central, REPROVADO."

**Disparou na Fase 3, no limite exato: 5 das 10 pessoas físicas responderam "não usaria".** [especulação]

| # | Pessoa física | Nota F3 | Usaria | Motivo declarado |
|---|---|---|---|---|
| 01 | Natália (jovem CLT) | 6 | talvez | sem meta de economia; não traz o histórico da planilha |
| 02 | Cleiton (endividado) | 3 | talvez | não mostra quanto gastar por dia; sem aviso |
| 03 | Mariana (renda variável) | 3 | talvez | o orçamento pede valor fixo; renda dela vai de R$ 1.900 a R$ 6.200 |
| 04 | Severino (desconfiado) | 2 | **não** | caderno resolve; precisa de internet; sem aviso |
| 05 | Joelma (rural, celular simples) | 1 | **não** | precisa de internet e memória; envelopes funcionam |
| 06 | Ivonete (71 anos) | 2 | **não** | sem aviso no celular; depende da filha; medo de perder dados |
| 07 | Rafael e Priscila (casal) | 2 | **não** | sem orçamento compartilhado nem "quem pagou" |
| 08 | Yasmin (estudante) | 1 | **não** | não vê problema a resolver; lançar dá mais trabalho que o ganho |
| 09 | Anderson (vários cartões) | 3 | talvez | sem parcela, fechamento de fatura e previsão de folga |
| 10 | Elisângela (mãe solo) | 4 | talvez | aviso de vencida só aparece se abrir o site |

Nenhuma pessoa física disse "sim". A Joelma mandou a linha de bloqueio com erro de formato ("placeholder") e corrigiu depois; o motivo também está na transcrição dela.

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se metade das pessoas físicas rejeitar a proposta central, REPROVADO."

Definição operacional, fixada agora: são 10 pessoas físicas. "Rejeitar" = responder `USARIA: não` ao fim da Fase 3. Se 5 ou mais das 10 responderem "não", o resultado é REPROVADO. "Proposta central" = usar o módulo Orçamentos para organizar o próprio mês.

### Espectro e lentes

Personas novas (não são as da simulação 1 e 2), por escolha do usuário, com peso em pessoa física.

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | jovem no primeiro emprego CLT, organizado | Power user |
| 2 | Pessoa física | endividado/no vermelho (cartão, empréstimo) | Pragmático |
| 3 | Pessoa física | renda variável (diarista, freelancer, bico) | Pragmático |
| 4 | Pessoa física | desconfiado ("o app do banco já mostra", "uso caderninho") | Cético |
| 5 | Pessoa física | celular simples, internet ruim, pouca memória | Indiferente |
| 6 | Pessoa física | acessibilidade (idoso, baixa visão ou pouca leitura) | Cético |
| 7 | Pessoa física | curinga: casal que divide as contas | Power user |
| 8 | Pessoa física | estudante universitário com bolsa ou estágio, mora com os pais | Indiferente |
| 9 | Pessoa física | assalariado com cartão de crédito cheio de parcelas e vários cartões | Power user |
| 10 | Pessoa física | mãe solo com Bolsa Família e renda informal | Pragmático |
| 11 | Pequeno negócio / MEI | vende comida pelo Instagram/WhatsApp e mistura dinheiro de casa e do negócio | Indiferente |
| 12 | Pequeno negócio / MEI | prestador de serviço (cabeleireira, manicure, pedreiro) | Cético |
| 13 | Já usa outra ferramenta | power user de planilha | Power user |
| 14 | Já usa outra ferramenta | usuário de app pronto (Mobills, Organizze ou app do banco) | Indiferente |
| 15 | Quem recomenda | educador financeiro / criador de conteúdo | Pragmático |
| 16 | Quem cuida da casa | mãe/pai que administra o orçamento da família e ajuda filho adulto | Cético |

Lentes: Power user 4, Pragmático 4, Cético 4, Indiferente 4.

**Desvio declarado da skill:** a skill pede no mínimo 2 personas por segmento. Com 10 pessoas físicas sobram 6 vagas para 4 segmentos, então "Quem recomenda" e "Quem cuida da casa" ficam com 1 cada. O contador foi tirado porque o tema é orçamento pessoal.

### Método

- App igual ao da simulação 2; Produto e Pontos fracos reaproveitados (escritos a partir das telas reais no Chrome). Bloco Problema igual ao das simulações 1 e 2.
- Perguntas da Fase 2 voltadas ao módulo Orçamentos.

## Adesão prevista por segmento [especulação]

| Segmento | N | Nota F3 | Nota R3 | Talvez | Não | Motivo principal |
|---|---|---|---|---|---|---|
| Pessoa física | 10 | 2,7 | 2,6 | 5 | 5 | sem aviso no celular; 50/20/30 não cabe em quem deve ou tem renda variável |
| MEI | 2 | 2,0 | 2,0 | 0 | 2 | casa e negócio são um dinheiro só; digitar tudo |
| Já usa outra ferramenta | 2 | 1,0 | 1,0 | 0 | 2 | nada automático (OFX, categoria automática, conexão com banco) |
| Educador financeiro | 1 | 5 | 4 | 1 | 0 | não divide com a esposa; projeto de uma pessoa |
| Cuida da casa | 1 | 2 | 2 | 0 | 1 | não entende os termos; quer anotar o que o filho deve |
| **Total** | **16** | **2,50** | **2,44** | **6** | **10** | |

**Para quem o Orçamentos serve hoje** (dito pelo próprio grupo, puxado pelo Márcio): pessoa que vive sozinha, tem salário fixo e gasto simples. Fica de fora: quem deve, quem tem renda variável, quem tem cartão parcelado, casal, quem mistura casa com negócio, quem não tem internet.

## Funcionalidades mais e menos valorizadas [especulação]

**Mais valorizadas:**
1. **Grátis, sem cadastro, sem CPF** — quase todas, de novo.
2. **Painel Contas a pagar / vencidas em vermelho** — Cleiton, Elisângela, Anderson, Rejane, Severino ("lista de conta pra riscar parece com meu caderno"). É o que mais se aproxima do jeito que essas pessoas já trabalham.
3. **Conta fixa** — Cleiton ("ajuda a não esquecer o gás e a luz"), Rejane, Severino ("boto só as conta fixa pra olhar").
4. **Lançamento rápido** — Natália ("lanche 12 e Enter, bom pra quem vive no ônibus").
5. **Importar CSV do Nubank** — Natália, Rafael. Mas Anderson e Felipe lembram que o Itaú não funciona.
6. **"Quem me deve" (fiado)** — fora do tema, mas Mariana, Adriano e Rejane dizem que é a única parte que usariam. Mariana: "o 'quem me deve' já tá salvando meu mês".
7. **Letra grande** — Ivonete.

**Menos valorizadas / rejeitadas:**
- **Sugestão 50/20/30 (Essencial/Reserva/Lazer)** — o achado mais forte desta simulação. Entendem os nomes (a troca de nomes da recomendação #6 funcionou), mas **rejeitam a proporção**. "Reserva de vinte por cento? Eu devo seis mil e oitocentos no cartão, de onde sai reserva? E lazer trinta por cento é piada" (Cleiton). "Lazer 30%? Eu não tenho lazer, moça" (Elisângela). "Meu essencial passa de metade fácil" (Cleiton, Márcio). Joelma, Anderson, Adriano e Mariana dizem o mesmo. Natália e o casal querem criar as próprias categorias. Só Severino e Ivonete acham que o "Essencial" serve.
- **Valor total do orçamento no começo** — não serve para renda variável (Mariana, Adriano, Rejane): "não sei que valor botar".
- **Salvar cópia** — todos entendem; ninguém acredita que vai lembrar. Priscila: "salvar cópia ela não faz nem a pau".

## Atritos de uso [especulação]

| # | Atrito | Qtd (entrevistas) | Quem |
|---|---|---|---|
| 1 | Sem aviso no celular/WhatsApp | 13 | Elisângela, Cleiton, Joelma, Ivonete, Severino, Rejane, Adriano, Mariana… |
| 2 | 50/20/30 não cabe na vida real | 10 PF citam as categorias; maioria rejeita a proporção | Cleiton, Joelma, Elisângela, Anderson, Adriano, Mariana, Márcio… |
| 3 | Cartão de crédito: parcela, fatura, fechamento | 13 citam cartão | Anderson, Cleiton, Felipe |
| 4 | Precisa de internet | 10 | Joelma, Severino, Ivonete |
| 5 | Meta de economia | 7 | Natália, Anderson |
| 6 | Dívidas (quanto devo, a quem, quando acaba) | 6 | Cleiton, Elisângela, Maria do Socorro ("o que o filho me deve") |
| 7 | Uso compartilhado (casal, namorado, esposa) | 5 | Rafael e Priscila, Bianca, Márcio |
| 8 | Renda variável | 4 | Mariana, Adriano, Rejane |
| 9 | "Quanto posso gastar por dia" | 3 | Cleiton |
| 10 | Importação só CSV de Nubank/Inter (Itaú, OFX, categoria automática) | 4 | Felipe, Anderson, Bianca, Yasmin |

## O que faria abandonar / recomendar

**Abandonar:** esquecer de abrir porque nada avisa (Elisângela: "sem aviso no zap vai ser igual todo mundo aqui, esquece"); o orçamento não bater com a vida (renda variável, dívida); ter que exportar o extrato todo mês (Yasmin: "trabalho demais").

**Recomendar:** Márcio fechou com uma recomendação condicionada ("vou falar dele no canal só como 'ferramenta pra testar', sem prometer"). O conselho dele, "teste um mês junto com o caderno, sem largar o que já funciona", foi adotado por Cleiton, Natália, Mariana, Rejane, Severino e Maria do Socorro.

## Dinâmica do grupo [especulação]

- **Notas quase paradas:** média 2,50 → 2,50 → 2,44. Yasmin subiu e desceu (1 → 2 → 1) e Márcio caiu um ponto (5 → 4).
- **Influenciador central: Márcio (educador financeiro).** Citado por 6 personas (Natália, Cleiton, Mariana, Anderson, Rejane, Maria do Socorro). Abriu o grupo já avisando "salvem a cópia" e "nunca deem senha do banco", e com isso nenhuma desconfiança de golpe se espalhou. O conselho "testar um mês junto com o caderno" virou a posição do grupo: ninguém largou o método atual, mas seis aceitaram testar ao lado dele.
- **Ivonete puxou os mais velhos** (Severino, Joelma, Maria do Socorro): "papel não cai a internet nem some", com ajuda da família.
- **Elisângela deu voz ao pedido mais repetido:** "se avisasse no zap eu usava direto". Joelma, Cleiton, Rejane, Adriano, Mariana e Ivonete repetiram.
- **Pares por realidade parecida:** Anderson ↔ Felipe (cartão, OFX, Itaú); Cleiton ↔ Elisângela (devendo, conta atrasada); Mariana ↔ Adriano ↔ Rejane (renda variável, casa e negócio misturados); Rafael ↔ Bianca (dividir com parceiro).
- **Dúvida de onboarding:** Yasmin, "onde fica esse CSV no Nubank?". Natália respondeu em dois toques. Mostra que a importação precisa de instrução dentro do app.

## Sinais adversariais

1. **Cleiton (3), perfil típico endividado:** "Reserva de vinte por cento? Eu devo seis mil e oitocentos no cartão… lazer trinta por cento é piada." O modelo de orçamento não foi feito para quem está no vermelho.
2. **Mariana (3):** "não sei que valor botar". Renda variável não cabe no "valor total do mês".
3. **Elisângela (4), mãe solo:** usaria "direto" se avisasse no WhatsApp; sem isso, esquece.
4. **Joelma (1):** sinal só na janela, dado acaba dia 20. "Não é pra quem saca tudo e paga em dinheiro."
5. **Ivonete (2) e Severino (2):** só com filho/filha do lado. O caderno não sai da gaveta.
6. **Rafael e Priscila (2):** sem dois usuários no mesmo orçamento, nem testam.
7. **Anderson (3):** sem parcela "3 de 12" e fechamento de fatura, a planilha ganha.
8. **Yasmin (1):** não tem problema a resolver; "painho paga tudo".
9. **Felipe (1) e Bianca (1):** sem categoria automática e conexão com banco, é "app de iniciante".
10. **Adriano (2) e Rejane (2):** casa e negócio são um dinheiro só; o Orçamentos e o Negócio separados não refletem isso.
11. **Maria do Socorro (2):** "orçamento", "categoria" ainda são palavras difíceis; e não tem onde anotar o que o filho deve.

## Sinal de alerta de viés

- **"Sim": 0%. "Talvez": 37,5% (6 de 16).** O alerta de simpatia (> 80%) não se aplica.
- **Personas novas:** os resultados não são contaminados pela 1ª e 2ª simulação. Mesmo assim, os mesmos temas voltaram (aviso no celular, internet, dados no aparelho, casal), o que reforça que não são efeito de um conjunto específico de personas.
- **Peso em pessoa física com baixa renda:** 6 das 10 pessoas físicas ganham até 2 salários mínimos ou estão endividadas. O resultado mostra o Orçamentos para esse público; uma amostra de classe média teria notas maiores.
- **Rodadas simultâneas:** Yasmin reclamou que Natália não respondeu porque as duas escreveram ao mesmo tempo. Efeito do método, não do produto.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Geral | Notificação no celular de conta vencendo (PWA com service worker; depois e-mail/WhatsApp via servidor) | adicionar | pedido mais repetido; Elisângela "usava direto" | 13 | `vite.config.js` (PWA), `BillsPanel.jsx` |
| 2 | Orçamentos | Começar sem 50/20/30: categorias da vida real ("Contas da casa", "Dívidas e parcelas", "Comida", "Transporte"), com percentuais opcionais | mudar | a proporção foi rejeitada por quase todo o público de baixa renda | 9 | `utils/defaultCategories.js`, `BudgetForm.jsx` |
| 3 | Orçamentos | Orçamento por **renda que entra**: lançar entradas no mês (salário, bico, freela, Bolsa Família) e o "valor do mês" vira a soma delas | mudar | renda variável não sabe "que valor botar" | 4 | `useBudgets.js`, `BudgetForm.jsx` |
| 4 | Orçamentos | **"Quanto posso gastar por dia"** até o próximo pagamento | adicionar | endividado típico; extensão barata do painel Contas a pagar | 3 | `expenseCalculations.js`, `BillsPanel.jsx` |
| 5 | Orçamentos | **Dívidas e parcelas**: compra parcelada "3 de 12" que se lança sozinha nos meses seguintes; dívida com saldo devedor | adicionar | cartão citado por 13; Anderson, Cleiton, Felipe | 6–13 | `useBudgets.js` (estende a conta fixa) |
| 6 | Orçamentos | **"Quem me deve" também no Orçamentos** (dinheiro emprestado a filho, parente) | adicionar | Maria do Socorro; reaproveita o fiado do Negócio | 1–3 | `utils/receivables.js` |
| 7 | Orçamentos | Meta de economia ("juntar R$ X para a moto até junho") | adicionar | Natália, Anderson | 2–7 | novo |
| 8 | Geral | Instrução de como exportar o CSV em cada banco, dentro da tela de importação; aceitar Itaú/OFX | mudar | Yasmin, Anderson, Felipe | 4 | `StatementImport.jsx`, `bankStatement.js` |
| 9 | Geral | Funcionar offline (PWA) | adicionar | Joelma, Severino, Ivonete | 3–10 | junto com #1 |
| 10 | Geral | Orçamento compartilhado (casal) | adicionar | depende de conta/servidor | 2–5 | branch `deploy-server` |

Ordem sugerida: **#2, #3 e #4** são mudanças de modelo do Orçamentos, sem servidor, e atacam diretamente quem rejeitou. **#1 e #9** juntos (PWA) atacam o bloqueio que se repete nas três simulações. #5 e #6 estendem coisas que já existem (conta fixa e fiado).

## Comparação com o MiroFish

Não existe resultado do Budget App em `/home/luan/Documentos/Projetos/MiroFish/`. Sem comparação.

## O que só usuários reais respondem

**Perguntas abertas:**
1. Quem está endividado usaria um orçamento que começa pelas dívidas, ou prefere não ver o tamanho delas (vergonha)?
2. "Quanto posso gastar por dia" muda comportamento ou só é olhado uma vez?
3. Quem tem renda variável lança as entradas, ou só os gastos?
4. Uma notificação de conta vencendo é suficiente para a pessoa abrir o app toda semana?
5. Pessoas que já usam caderno trocariam, ou usariam o app só para o que o caderno não faz (avisar)?

**Plano curto de validação:**
- **Quem entrevistar:** 3 pessoas endividadas (até 2 salários mínimos), 2 com renda variável (diarista, freelancer), 2 com cartão parcelado, 1 casal, 1 pessoa idosa com ajuda da família.
- **5 perguntas:**
  1. "Quanto entrou de dinheiro no mês passado? Como você sabe?"
  2. "Quanto você deve hoje, e a quem?"
  3. "Se você soubesse quanto pode gastar por dia até o próximo pagamento, mudaria alguma coisa?"
  4. "Qual conta você mais esquece? O que te lembraria a tempo?"
  5. "Se alguém te dissesse para guardar 20% do que ganha, o que você responderia?"
- **Teste de usabilidade** (no celular da pessoa, sem ajuda, cronometrado):
  1. "Monte o orçamento deste mês do seu jeito." Observar se aceita o 50/20/30 ou apaga.
  2. "Lance a parcela do cartão que você está pagando."
  3. "Me diga quanto você ainda pode gastar este mês."
