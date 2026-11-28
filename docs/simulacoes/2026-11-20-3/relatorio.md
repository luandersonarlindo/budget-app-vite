# Simulação de usuários do Budget App — simulação 7: Hábito e retenção [especulação]

2026-11-20 · 16 personas novas · foco: o que faz a pessoa voltar ao app depois de 3 meses (avisos, lembretes)? · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: REPROVADO

Condição de parada (texto exato do pré-compromisso):

> "Se metade das personas disser que já teria parado de usar antes de completar o 1º mês, REPROVADO."

**Disparou com folga: 14 das 16 responderam `PAROU_ANTES_DO_MES1: sim` (o limite era 8).** [especulação]

- Ainda usando no 3º mês: **2 de 16**, ambos com motivo específico: Eliane (mercadinho) por causa do fiado com "Cobrar"; Wellington (educador) só para copiar as contas fixas no dia 1º.
- Quando pararam: a maioria entre a 2ª e a 3ª semana; Carlos Eduardo no 3º dia; ninguém criou o mês novo no dia 1º, exceto os 2 que ficaram.
- Motivo declarado: **"o site não avisa nada" em 14 de 16**. Usaria: 0 sim, 14 talvez, 2 não. Nota média 2,00 → 2,81 (subiu só com a cobrança do grupo).

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se metade das personas disser que já teria parado de usar antes de completar o 1º mês, REPROVADO."

Definição operacional, fixada agora: a experiência é revelada em 4 fases (problema → produto e primeiro dia → primeira semana e virada do mês → três meses). Ao fim da Fase 3 (antes de saber o que existe no mês 3), cada persona responde `PAROU_ANTES_DO_MES1: sim | não` ("eu já teria parado de abrir antes de completar o primeiro mês"). Se 8 ou mais das 16 responderem "sim", o resultado é REPROVADO. A resposta é gravada na Fase 3 e não muda depois.

### Espectro e lentes (distribuição padrão da skill)

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | jovem no primeiro emprego CLT, organizado | Power user |
| 2 | Pessoa física | endividado (cartão, empréstimo) | Pragmático |
| 3 | Pessoa física | renda variável (diarista) | Pragmático |
| 4 | Pessoa física | desconfiado ("o app do banco já mostra") | Cético |
| 5 | Pessoa física | celular simples, internet ruim, iPhone antigo herdado | Indiferente |
| 6 | Pessoa física | idoso com baixa visão que usa com ajuda | Cético |
| 7 | Pessoa física | curinga: casal recém-casado que quer organizar | Indiferente |
| 8 | Pequeno negócio / MEI | vende doce pelo Instagram, mistura dinheiro | Pragmático |
| 9 | Pequeno negócio / MEI | eletricista que trabalha por serviço | Indiferente |
| 10 | Pequeno negócio / MEI | mercadinho com caderno de fiado | Power user |
| 11 | Pequeno negócio / MEI | cético que confia só no app da maquininha | Cético |
| 12 | Já usa outra ferramenta | largou Mobills e planilha várias vezes | Power user |
| 13 | Já usa outra ferramenta | usa app do banco com categorias automáticas | Indiferente |
| 14 | Quem recomenda | educador financeiro com canal no YouTube | Pragmático |
| 15 | Quem recomenda | contador de MEIs | Cético |
| 16 | Quem cuida do dinheiro da casa | mãe que administra a família e ajuda filho adulto | Pragmático |

Lentes: Pragmático 5, Power user 3, Cético 4, Indiferente 4.

### Método

- Fase 1: problema + hábitos ("o que você já começou e largou?"). Fase 2: produto + primeiro dia. Fase 3: primeira semana e virada do mês (sem aviso, sem mês automático, faixa de cópia, iPhone apaga após 7 dias). Fase 4: três meses + pontos fracos.
- Correção do viés da simulação 6: a persona não sabe o que vem na fase seguinte.
- Saída: `NOTA`, `BLOQUEIO`, `USARIA`, `PAROU_ANTES_DO_MES1` (dado na Fase 3), `AINDA_USA_MES3`.

## Retenção por segmento [especulação]

| Segmento | Personas | Pararam antes do mês 1 | Nota F4 → R3 | O que segurou ou derrubou |
|---|---|---|---|---|
| Pessoa física | 7 | 7 | 1,57 → 2,86 | sem aviso; quem lembra das contas é a filha, a esposa, o SMS do banco |
| Pequeno negócio / MEI | 4 | 3 | 2,75 → 3,25 | só o fiado segurou (Eliane); maquininha e cansaço derrubaram |
| Já usa outra ferramenta | 2 | 2 | 1,50 → 2,50 | Nubank já avisa e categoriza; atraso gera vergonha (Larissa) |
| Quem recomenda | 2 | 1 | 2,50 → 3,00 | contadora: 4 clientes, nenhum passou do dia 1º |
| Quem cuida da casa | 1 | 1 | 2,0 → 3,0 | só lembra "do que aparece na frente" |

## Por que as pessoas param (do mais citado ao menos) [especulação]

| Motivo | Quem citou |
|---|---|
| **Nada avisa** (nem conta vencendo, nem "lance hoje", nem fiado atrasado); "só lembro do que chega no WhatsApp" | 14 de 16 |
| Ter que digitar tudo; o banco/maquininha já mostram sozinhos | Carlos, Bruno, Gilberto (3) |
| **Atraso vira vergonha:** "juntou lançamento atrasado e deu vergonha de abrir, igual Mobills" | Larissa, Thiago, Camila, Bruno (4) |
| Não fica na tela do celular; ninguém sabia do "adicionar à tela inicial" | Thiago, Patrícia, Terezinha (3) — Larissa achou, "mas atalho não resolve" |
| **iPhone apagou os dados** após 7 dias sem abrir (Camila perdeu tudo) ou o medo disso | Camila, Josefa, Patrícia, Wellington (4 de 4 com iPhone) |
| Mês novo não aparece sozinho; ninguém copiou o mês no dia 1º | implícito em 14 |
| Usar sozinho; quem mantém hábitos tem alguém junto (esposa, filha, neta, amiga) | Carlos, Severino, Josefa, Terezinha, Camila (5) |

## O que faria voltar ("a UMA coisa", rodada 2)

- **Aviso pelo WhatsApp: 13 de 16.** Conteúdos pedidos: "conta vence essa semana" (8), "fulano te deve R$ X" (Ana Paula), "hora de fechar o caixa" às 20h30 (Eliane), lembrete diário tipo Duolingo (Thiago), áudio (Severino).
- Alguém junto: esposa (Carlos), família (Severino), Rafael vendo o mesmo (Camila).
- Puxar as vendas da maquininha (Gilberto). Cópia automática (Patrícia).

## Dinâmica do grupo [especulação]

- **Consenso instantâneo e reconfortante:** "não é só eu" baixou a culpa (Rosângela, Camila, Josefa subiram 1 ponto na R2), mas não fez ninguém voltar.
- **O desafio de 30 dias foi a única coisa que mudou comportamento:** Wellington propôs perguntar todo domingo "quem lançou a semana?". **11 de 15 entraram**; 10 subiram a nota. Explicação deles: "o post de domingo no zap vira o aviso que o site não dá" (Thiago, Josefa, Maria das Dores, Larissa, Ana Paula, Terezinha); "igual a amiga da academia / o Strava / as irmãs da igreja".
- **Mas é frágil:** o próprio Wellington estima que 4 de 15 chegam ao fim; vários já avisam a saída ("se vier encomenda de Natal eu sumo", "se sumir tudo no iPhone eu saio", "respondo 'lancei' mentindo um pouquinho").
- **Larissa trouxe o atalho na tela** (menu do Chrome), mas concluiu: "atalho não resolve, a gente esquece igual".

## Sinais adversariais

1. **Carlos Eduardo (técnico de enfermagem):** largou no 3º dia; "o Nubank já me mostra por categoria sem eu fazer nada". Não entra no desafio.
2. **Bruno (telemarketing):** "esqueci que existia"; não entra no desafio porque teria "vergonha de responder".
3. **Gilberto (barraca):** fecha à meia-noite; só voltaria se puxasse a maquininha.
4. **Patrícia (contadora):** indicou para 4 clientes MEI, nenhum passou do dia 1º; "o cliente culpa a gente" se perder dados no iPhone.
5. **Camila (iPhone 11):** perdeu todos os dados depois de uma semana sem abrir.
6. **José Marcos:** entraria no desafio "mentindo um pouquinho" — a cobrança social sem dado real vira teatro.

## Sinal de alerta de viés

- **"Usaria sim": 0%. Ainda usa no mês 3: 12,5%.** O alerta de simpatia não se aplica.
- **Priming:** o Bloco 3 começava com "O site não manda nenhum aviso". Isso provavelmente uniformizou o motivo (14 de 16 com a mesma frase). O resultado de abandono é coerente com as simulações 1 a 6 (aviso no celular foi pedido em todas), mas a proporção exata do motivo deve ser lida com cautela.
- **Personas de LLM são disciplinadas demais na narração**, mas aqui o efeito foi o inverso: todas seguiram o histórico de "largar" do perfil. O perfil pediu explicitamente histórico de hábitos largados, o que pode ter puxado o abandono para cima.
- **Formato de saída:** 3 personas mandaram "BLOCKEIO_PLACEHOLDER" e corrigiram no reenvio, coerente com as transcrições.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Geral | **Lembrete sem servidor, já:** botão "Me lembrar toda semana" que gera um evento recorrente na agenda do celular (arquivo .ics: domingo 19h "Anotar a semana no Budget App" com o link) e, nas contas fixas, um evento por vencimento | adicionar | aviso pedido por 15 de 16; funciona hoje sem conta | 15 | novo `utils/calendarReminder.js`, `BillsPanel.jsx` |
| 2 | Geral | **PWA instalável + notificação local** (ícone na tela, abre offline, avisa "conta vence amanhã" quando o navegador permitir) | adicionar | atalho + aviso; Android cobre a maioria | 15 | `vite.config.js` (vite-plugin-pwa), service worker |
| 3 | Geral | **Aviso no WhatsApp** (conta vencendo, fiado atrasado, fechar caixa) | adicionar | 13 pediram WhatsApp, não notificação | 13 | depende de servidor + API do WhatsApp: branch `deploy-server` |
| 4 | Geral | **Instalar no iPhone (adicionar à Tela de Início)** com passo a passo, porque app instalado não perde os dados em 7 dias; e avisar o risco no primeiro uso em iPhone | adicionar | Camila perdeu tudo; 4 de 4 com iPhone citaram | 4 | `BackupBanner.jsx`, detecção de iOS |
| 5 | Orçamentos | **Mês novo automático** no primeiro acesso do mês (copia as contas fixas sozinho e mostra "Novembro começou: 4 contas fixas já estão aí") | mudar | ninguém copiou o mês no dia 1º | 14 | `useBudgets.js` (`copyBudget` ao abrir) |
| 6 | Geral | **Sem culpa ao voltar:** ao abrir depois de dias, "Bem-vindo de volta. Quer lançar só o total da semana?" (um campo) em vez da lista vazia de atrasos | adicionar | vergonha de abrir com atraso | 4 | `QuickAdd.jsx` |
| 7 | Geral | **Resumo da semana para compartilhar** no WhatsApp (gastei X, falta pagar Y) com um toque — alimenta desafios de grupo e duplas | adicionar | o desafio de grupo foi a única coisa que trouxe gente de volta | 11 | `utils/weeklySummary.js` |
| 8 | Geral | **Dupla/parceiro de cobrança** (esposa, filha) — versão simples: mandar o resumo para uma pessoa toda semana | adicionar | quem mantém hábitos tem alguém junto | 5 | junto com #7 |
| 9 | Negócio | Importar vendas da maquininha (já recomendado na sim. 4) | adicionar | Gilberto | 1 (+8 da sim. 4) | `bankStatement.js` |

Ordem sugerida: **#1, #4, #5 e #6** são baratos e não precisam de servidor. **#2** é o passo seguinte (PWA). **#7 e #8** transformam o comportamento do grupo em recurso. **#3** é o pedido mais forte, mas depende da decisão da simulação 10 (servidor).

## Comparação com o MiroFish

Não existe resultado do Budget App em `/home/luan/Documentos/Projetos/MiroFish/`. Sem comparação.

## O que só usuários reais respondem

**Perguntas abertas:**
1. Um evento na agenda do celular (sem WhatsApp) faz a pessoa abrir, ou é ignorado como os outros?
2. Quem recebe aviso de "conta vence amanhã" lança os outros gastos também, ou só paga a conta?
3. Desafios em grupo de WhatsApp duram mais de 4 semanas?
4. Pessoas com iPhone instalam na Tela de Início se o site explicar?
5. Quem voltou depois de semanas prefere recomeçar do zero ou lançar o atrasado?

**Plano curto de validação (estudo de diário, 4 semanas):**
- **Quem:** 8 pessoas (4 Android, 3 iPhone, 1 celular simples), metade com uma dupla (cônjuge/filho), metade sozinha.
- **Como:** todas começam no mesmo dia; metade recebe o lembrete de agenda (#1), metade não. Um grupo de WhatsApp com pergunta de domingo para metade.
- **Medir:** dias com pelo menos um lançamento por semana; quem criou o mês novo; quem perdeu dados; motivo de parar (entrevista curta de 5 min ao fim).
- **5 perguntas de saída:** "Quando foi a última vez que abriu? Por quê?", "O que te lembrou?", "O que te fez parar?", "Quem mais sabia que você estava usando?", "O que te faria abrir amanhã?"
