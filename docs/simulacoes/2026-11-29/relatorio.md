# Simulação de usuários do Budget App [especulação]

2026-11-29 · série 2, simulação 1 · 16 personas novas · tema: app inteiro, versão atual (produção, `main` `0b6f08e`) · personas em subagentes Sonnet

## Resultado: REPROVADO

**Condição de parada (gravada antes):** "Se 8 ou mais das 16 personas disserem que não usariam o app, REPROVADO." Conta a resposta depois da Rodada 3.

**Disparou, no limite exato:** 8 de 16 disseram "não" (P02, P04, P05, P07, P09, P11, P12, P16). As outras 8 disseram "talvez", e nenhuma disse "sim". O placar não mudou em nenhum momento: foi 8 "não" e 8 "talvez" na Fase 3, na Rodada 2 e na Rodada 3. O grupo não converteu ninguém. `[especulação]`

**Nota média (chance de ainda usar daqui a 3 meses, de 0 a 10):** 3,50 na Fase 3, 3,88 na Rodada 2 e 3,72 na Rodada 3. Arquivos: `placar-fase3.txt` e `placar-final.txt`.

**Comparação com a série 1 (mesma régua):**

| Simulação | Versão do app | Nota (F3 → R3) | Resultado |
|---|---|---|---|
| S1 da série 1 | antes das recomendações (`2603bd2`) | 1,69 → 1,44 | REPROVADO |
| S2 da série 1 | depois das 12 recomendações (`5b5707e`) | 2,62 → 2,69 | REPROVADO |
| **S1 da série 2** | produção atual (`0b6f08e`) | **3,50 → 3,72** | **REPROVADO** |

A nota subiu cerca de 1 ponto desde a S2 e mais de 2 desde a S1. Mesmo assim, o resultado continua reprovado. O bloqueio mudou de natureza:
- **Série 1:** os bloqueios eram digitar tudo e dados presos no aparelho.
- **Agora:** o bloqueio é ter de criar conta sem poder experimentar, somado à senha do Gmail que a pessoa não sabe. `[especulação]`

## Pré-compromisso

Gravado antes de gerar as personas.

**Condição de parada (escolhida pelo responsável):** "Se 8 ou mais das 16 personas disserem que não usariam o app, REPROVADO." Conta a resposta final da persona depois da Rodada 3 do grupo ("usaria: não"). "Talvez" não conta como "não".

**Comparação:** é a mesma régua da S1 e da S2 da série 1 (as duas reprovadas: 1,69 → 1,44 e 2,62 → 2,69).

**Espectro (16 personas, distribuição padrão da skill):**

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | Jovem no primeiro emprego CLT, organizado | Power user |
| 2 | Pessoa física | Endividado (cartão e empréstimo) | Pragmático |
| 3 | Pessoa física | Renda variável (motorista de app, freelancer ou diarista) | Pragmático |
| 4 | Pessoa física | Desconfiado ("o app do banco já mostra", "uso caderninho") | Cético |
| 5 | Pessoa física | Celular simples, internet ruim, pouca memória | Indiferente |
| 6 | Pessoa física | Necessidade de acessibilidade (baixa visão ou pouca leitura) | Cético |
| 7 | Pessoa física | Curinga (fora do perfil esperado) | Indiferente |
| 8 | Negócio / MEI | Vende comida pelo Instagram e WhatsApp, mistura dinheiro de casa e do negócio | Pragmático |
| 9 | Negócio / MEI | Prestador de serviço (manicure, eletricista ou cabeleireira) | Indiferente |
| 10 | Negócio / MEI | Comércio com funcionário, já usa planilha ou caderno de fiado | Power user |
| 11 | Negócio / MEI | Cético que confia só no app da maquininha ou do banco | Cético |
| 12 | Outra ferramenta | Power user de planilha (Google Sheets com fórmulas) | Power user |
| 13 | Outra ferramenta | Usuário de app pronto (Mobills, Organizze ou app do banco) | Cético |
| 14 | Quem recomenda | Contador que atende MEIs | Power user |
| 15 | Quem recomenda | Educador financeiro ou criador de conteúdo | Pragmático |
| 16 | Quem cuida da casa | Mãe ou pai que administra o orçamento da família e ajuda filho adulto | Indiferente |

Lentes: 4 pragmáticos, 4 céticos, 4 power users e 4 indiferentes. A skill pede "no mínimo 3 de cada", e com 16 personas a distribuição sai igual.

**Regra extra desta série:** personas **novas**. Nenhum nome ou perfil da série 1 (`docs/simulacoes/2026-11-*`) pode se repetir.

## Adesão prevista por segmento

| Segmento | Personas | Nota F3 → R3 | Talvez | Não | Motivo principal |
|---|---|---|---|---|---|
| Pessoa física | P01–P07 | 3,14 → 3,36 | 3 (P01, P03, P06) | 4 (P02, P04, P05, P07) | Conta obrigatória sem modo de teste; a senha do Gmail que a pessoa não sabe (P02, P04, P05); falta o que cada um mais queria (juros da dívida, "quanto fiz na semana", meta) |
| Negócio / MEI | P08–P11 | 3,75 → 3,75 | 2 (P08, P10) | 2 (P09, P11) | O fiado com "Cobrar" agrada a todos; trava em digitar tudo (P09), em quem está por trás (P11) e em funcionário com acesso limitado (P10) |
| Outra ferramenta | P12, P13 | 3,50 → 4,00 | 1 (P13) | 1 (P12) | Importa só Nubank e Inter; sem edição em massa e sem tag (P12); medo de cobrança escondida (P13) |
| Quem recomenda | P14, P15 | 5,00 → 5,50 | 2 | 0 | Usariam, mas **não indicam**: uma pessoa só, sem revisão de fora, sem resposta por escrito sobre a LGPD, sem testar sem conta |
| Quem cuida da casa | P16 | 2 → 2 | 0 | 1 | Não dá para a família ver junto; vira tarefa só dela |

Pela regra 4 (não tirar média das rejeições), pesam mais quatro perfis típicos:
- o endividado (P02);
- o desconfiado do caderno (P04);
- a feirante de celular simples (P05);
- a mãe que cuida da casa (P16).

Os quatro deram nota de 1 a 3, e nenhum se mexeu no grupo. `[especulação]`

## Funcionalidades mais e menos valorizadas

**Mais valorizadas:**
1. **"Quem me deve" com "Cobrar" pelo WhatsApp:** elogiado por P04, P05, P07, P08, P09, P10, P11, P14 e P16, inclusive por quem não usaria. É o único recurso que todos os MEIs aprovaram.
2. **Lançamento em uma linha e microfone** ("vendi 3 marmitas de 18 pra Joana fiado", "mercado 52,30"): P01, P03, P04, P06, P08, P13, P15 e P16. Ressalvas: barulho no trabalho (P09, P10, P11) e vergonha de falar em público (P01, P12).
3. **Grátis, sem propaganda, sem empréstimo, sem CPF nem banco:** quase todos. Isso tirou o medo de golpe de P02, P06 e P13 só depois que outros confirmaram no grupo.
4. **Separar "Dinheiro de casa" de "Meu negócio"** e **"Baixar para o contador":** P08, P10, P11 e P14.
5. **Importar extrato:** P01, que usa Nubank e Inter. Todos os outros esbarram no banco que não entra.
6. **Baixar tudo e apagar a conta:** P06 e P13 foram procurar antes de criar a conta, e isso deu confiança.

**Menos valorizadas ou mal entendidas:**
1. **Código de recuperação e pessoa de confiança:** ninguém entendeu de primeira; 11 disseram que perderiam o código. P05, P09 e P16 entregariam tudo à filha ou à esposa. P06 e P11 acharam que dar um código a alguém "parece golpe".
2. **Essencial / Reserva / Lazer (50/20/30):** "Reserva de 20% é piada", segundo P02, P03, P06, P07, P13 e P16. P15 ensina parecido e aprovou.
3. **"Sair rápido":** "esquisito" para 10. Cinco perceberam sozinhas para que serve (mulher em situação de violência) e acharam útil para outras pessoas, nunca para si.
4. **"Margem":** P02, P05 e P09 não sabem o que é. "Quanto sobra a cada R$ 100" foi entendido (P08, P11).
5. **Abas e quantidade de coisas:** "coisa demais" para P04, P05, P09, P15 e P16. O primeiro olhar assusta quem só quer anotar o fiado ou quem pagou a luz.

## Atritos de uso (do mais citado ao menos citado)

| # | Atrito | Quem citou | Peso |
|---|---|---|---|
| 1 | **Precisa de conta e não dá para testar com exemplo** | Praticamente todos (16) | Bloqueio para P02, P04, P05, P09 e P16; incômodo para o resto |
| 2 | **Não sabe a senha do Gmail** (foi o filho, o sobrinho ou a filha que criou) e tem medo do link de confirmação | P02, P04, P05, P09, P16 | Bloqueio total para os 5 |
| 3 | **Confiança: uma pessoa só, ninguém de fora revisou, endereço "vercel.app"** | P02, P04, P06, P07, P11, P14, P15 (e P13, em parte) | Bloqueio para indicar (P14, P15) e para usar (P04, P11) |
| 4 | **Digitar tudo; o extrato só entra do Nubank e do Inter** | P06 (Itaú), P07, P08, P09, P10, P12 (Itaú), P13, P15 (Caixa e Bradesco das seguidoras) | Desistência em semanas |
| 5 | **Código de recuperação confuso**, com medo de perder tudo | 11 de 16 | Baixa a confiança na cópia automática |
| 6 | **Coisa demais na tela** | P04, P05, P09, P15, P16 | Primeiro uso |
| 7 | **Avisos no iPhone só ao abrir o site** | P06, P15 | Médio |

## O que faria abandonar / recomendar

**Abandonar:**
- conta sem teste;
- senha que a pessoa não sabe;
- digitar tudo;
- faltar o recurso que cada um precisa: juros da dívida (P02), "quanto fiz na semana e quanto falta pro aluguel" (P03), meta e comparação entre meses (P01, P12), funcionário e caixa com acesso limitado (P10), estoque (P11), a família ver junto (P16), confirmação de que o leitor de tela funciona (P06);
- para P12: edição em massa, tag, regra de categoria e Itaú.

**Recomendar:**
- **P08:** para outras vendedoras de doce e marmita, por causa do fiado.
- **P10:** para quem trabalha sozinha (salão, barraca).
- **P01:** para colegas de Nubank.
- **P13:** para colegas professoras cansadas do Mobills, depois de um mês sem cobrança.
- **P14 e P15:** com três condições antes de indicar em massa:
  1. o parecer do contador sobre o arquivo exportado;
  2. a resposta por escrito do responsável sobre onde ficam os dados e como o projeto se sustenta;
  3. um mês de uso.

## Dinâmica do grupo

- **Ninguém mudou de lado.** As notas variaram no máximo 1 ponto: P01 de 6 para 7; P04, P11 e P12 de 3 para 4 e voltaram a 3 ou 4; P10 de 4 para 5 e voltou a 4. O resultado final é igual ao da Fase 3. `[especulação]`
- **O contador (P14) virou referência.** Ele se ofereceu para conferir o arquivo exportado, e isso subiu um pouco as notas de P04, P08, P10, P11 e P12. Na Rodada 3, ele mesmo disse que "virar referência aumenta o risco pra mim". Em seguida, P10 decidiu **não** colocar os ~30 nomes de fiado antes da conferência, e a nota dela baixou.
- **A educadora (P15) segurou a indicação** ("ainda não indico no perfil", "não é publi"). Isso deu confiança a P04 e P13, mas também serviu de freio: P11 baixou a nota porque "até quem testou não indica".
- **A dor da senha virou coro.** Dores (P05), Zildete (P16), Edmilson (P02) e Jaqueline (P03) se reconheceram umas nas outras ("a gente é do mesmo jeito, comadre"). Michele (P08) e Tainá (P13) tentaram ajudar ("pede pra filha entrar contigo uma vez"), sem efeito.
- **Perguntas que ficaram sem resposta, e por isso continuaram pesando:**
  - "mostra o juro da dívida?" (P02, três vezes): não mostra;
  - "o leitor de tela fala o nome dos botões?" (P06, duas vezes);
  - "tem plano pago escondido?" (P13);
  - "o arquivo abre em colunas no Excel?" (P12, P01, P14);
  - "como o rapaz paga a conta?" (P15, P11).
- **Uma informação errada circulou e uma certa não chegou.** O Joaquim (P11) disse que "dá pra baixar em planilha" sem ter criado conta, e P01 e P12 se apoiaram nisso. O app de fato baixa a planilha (CSV lançamento por lançamento, em "Cópia e planilha"), mas **o briefing não mencionou isso** (ver "Limitações do método").

## Sinais adversariais (as rejeições, uma por uma)

- **P02 Edmilson (vigilante, endividado, Moto E20 trincado), nota 2:** "Pra mim a conta obrigatória é o maior empecilho." Tem medo de clicar em link de confirmação, não lembra a senha do Gmail e queria saber o juro de cada dívida, o que o app não mostra. Acha que "vercel.app parece coisa de golpe".
- **P04 Reginaldo (mestre de obras, cético), nota 3:** "Ele mesmo que revisou o que ele mesmo fez? Aí eu não boto meus dados." Pediu conta, ele largou. Só olharia com o filho do lado, e o app não tem visão "por obra".
- **P05 Dores (feirante, sinal só no terreiro, celular cheio), nota 1:** só quer o fiado. Sem Gmail que saiba a senha, não entra; "Do jeito que tá, fico no meu caderninho."
- **P07 Samara (atendente e maquiadora, curinga), nota 2:** não vê problema a resolver, e o "Dividir e lembrar" tem cara de casal. Teria de digitar tudo e não sabe baixar o extrato. Achou o "vercel.app" com cara de teste.
- **P09 Edcarlos (eletricista), nota 2:** "Se for pra digitar, eu não uso." Não sabe a senha do Gmail (foi o sobrinho que criou) e não postou nada no grupo. É o perfil típico do prestador de serviço.
- **P11 Joaquim (loja de peças de moto, cético), nota 3:** pessoa só, sem telefone, "vercel.app", sem estoque e sem teste sem conta. Só entraria se o contador dele indicasse.
- **P12 Hugo (planilha com fórmulas), nota 4:** só Nubank e Inter (falta o Itaú), sem edição em massa, sem tag, sem regra e sem busca. "Uso uma ou duas semanas por curiosidade e volto pro Sheets."
- **P16 Zildete (merendeira, cuida da casa), nota 2:** "Cada um com a sua conta e o outro não vê nada? Aí não serve pra mim." Não sabe a senha do Gmail (foi o filho que criou).

## Sinal de alerta de viés

Ninguém disse "sim". "Talvez" mais "sim" deu 50%, e só "sim" deu 0%, longe dos 80% que indicariam personas simpáticas demais. O risco aqui é o contrário: personas que não mudam de ideia. No grupo, nenhuma das 16 trocou de resposta, e as notas quase não se mexeram. Em grupos reais costuma haver mais contágio, para os dois lados. `[especulação]`

Três personas (P05, P09, P16) e P02 repetem quase a mesma barreira (Gmail que outra pessoa criou). Pode ser exagero do gerador de perfis, que pediu "pelo menos 5 com atrito forte". Mesmo assim, é uma barreira conhecida na vida real em Pernambuco.

## Limitações do método

1. **O briefing não citou a exportação em planilha** ("Cópia e planilha > Baixar planilha (Excel)", com cada lançamento, data, tipo, status e cliente do fiado). Com isso, P12, P14 e P01 trataram a exportação como dúvida. Se tivessem sabido, P12 e P14 talvez subissem um ponto, mas a resposta de P12 dificilmente mudaria, porque ele também exige edição em massa, tag e Itaú. A lacuna é minha, não das personas.
2. **O app não foi percorrido de novo no navegador para esta simulação;** o bloco Produto veio das passadas de 28 e 29/11 (ver `briefing.md`).
3. **Personas em subagentes Sonnet**, e o desenvolvedor não respondeu no grupo. Num grupo real, ele poderia responder às perguntas sem resposta (juros, leitor de tela, plano pago, planilha), o que mudaria a dinâmica.

## Recomendações

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas que sustentam | Onde mexer |
|---|---|---|---|---|---|---|
| 1 | Geral | **"Testar com um exemplo" sem conta** (RF-07): um botão na vitrine abre o app com dados fictícios, só neste aparelho, e oferece "começar de verdade" no fim | adicionar | O atrito nº 1; sem ele, a educadora e o contador não indicam | 16 (bloqueio para 5) | `src/components/showcase/Showcase.jsx`, `src/components/auth/AuthGate.jsx`, `src/utils/sessionCache.js` |
| 2 | Geral | **Entrar sem saber a senha do Gmail:** código de 6 números por e-mail (RF-40, já previsto como melhoria), sem senha e sem link | adicionar | A senha que o filho criou trava os perfis típicos | P02, P04, P05, P09, P16 | `server/auth.js` (Better Auth, plugin de código por e-mail), `src/components/auth/AuthForms.jsx` |
| 3 | Geral | **Página "Quem faz e como se sustenta"**, com rosto, cidade, por que é grátis e o que acontece se parar; mais um **domínio próprio** (.com.br) | adicionar | "vercel.app parece golpe" e "quem paga a conta?" | P02, P04, P07, P11, P13, P14, P15 | `src/components/AboutPage.jsx`, a vitrine, a Vercel (domínio) |
| 4 | Geral | **Revisão de 2ª parte da segurança** (colega ou professor) com um resumo publicado, antes de a educadora e o contador indicarem em massa | mudar processo | Os dois que recomendam condicionam a indicação a isso; na S10 da série 1, foram 8 de 16 | P04, P11, P14, P15 (e P02, P06) | `docs/auditoria-direitos/` (a regra do §1 já prevê; seria antecipar) |
| 5 | Geral | **Exportação visível e compatível com o Excel em português:** separador `;` (ou a escolha entre Excel e Sheets) e o botão também em "Minha conta" e no Relatório do ano, dizendo "cada lançamento numa linha" | mudar | A dúvida "abre em colunas?" e a "exportação completa" | P01, P11, P12, P14 | `src/utils/exportImport.js`, `src/components/AccountPage.jsx` |
| 6 | Geral | **Explicar a cópia automática em uma frase**, com o código de recuperação guardado no WhatsApp da pessoa de confiança (botão "Mandar o código pro zap de quem eu confio") | mudar | 11 de 16 se perderam; vários já fariam isso por conta própria (P03, P07, P13) | 11 | `src/components/auth/VaultCard.jsx`, `src/components/auth/TrustedPeople.jsx` |
| 7 | Orçamentos | **Tipos de gasto da vida real** (RF-09) e a regra 50/20/30 só como sugestão opcional | mudar | "Reserva de 20% é piada" | P02, P03, P06, P07, P13, P16 | `src/utils/defaultCategories.js`, `src/components/budget/FirstMonth.jsx` |
| 8 | Orçamentos | **Dívidas com juros:** valor, parcela e juros de cada dívida, com "qual atacar primeiro" | adicionar | É o motivo de P02 querer o app; ninguém no grupo soube responder | P02 (e P06, P13, com dívida no cartão) | um novo `src/utils/debts.js`, a aba "Contas e parcelas" |
| 9 | Orçamentos | **"Quanto fiz na semana e quanto falta pro aluguel"** para renda variável (perto do RF-16 e do RF-10) | adicionar | A tela que P03 procurou e não achou | P03 (e P15, para as seguidoras de renda variável) | `src/components/budget/BudgetDetailView.jsx` |
| 10 | Orçamentos | **Meta de economia e comparação entre meses** (RF-17) | adicionar | "Sem isso vira só um caderno mais bonito" | P01, P12 | `src/components/BudgetList.jsx` |
| 11 | Geral | **Mais bancos no extrato** (Itaú, Caixa, Bradesco, BB) e colunas mapeáveis (RF-21) | adicionar | Quem não é de Nubank ou Inter digita tudo | P06, P12, P13, P15 | `src/utils/bankStatement.js`, `src/components/budget/StatementImport.jsx` |
| 12 | Geral | **Dizer na vitrine que o app foi testado com TalkBack e VoiceOver** (RNF-07 já feito) e pedir avaliação de quem usa leitor de tela | adicionar | A pergunta do P06 ficou sem resposta duas vezes | P06 | `src/components/showcase/Showcase.jsx` |
| 13 | Negócio | **Acesso de funcionário** (lança vendas sem ver lucro e retirada) e **pagamento de funcionário** | adicionar | Condição de P10; entra no plano do uso compartilhado (RF-44 a RF-48) | P10 | plano próprio (RF-44+) |
| 14 | Orçamentos | **Família vendo junto** | adicionar | Condição de P16; também é o RF-44+ | P16 | plano próprio (RF-44+) |

## Comparação com o MiroFish

Não existe pasta de resultados do Budget App em `/home/luan/Documentos/Projetos/MiroFish/` (só `resultados-formandos`). Sem comparação nesta rodada.

## O que só usuários reais respondem

1. Quantas pessoas desistem na tela de entrar? E quantas delas não sabem a senha do Gmail?
2. Um modo "testar com exemplo" faz mais gente criar conta depois, ou só adia a desistência?
3. O fiado com "Cobrar" é usado de verdade por quem vende, ou só agrada na demonstração?
4. Uma página com o rosto e a história do responsável, mais um domínio .com.br, aumenta a confiança de quem é cético?
5. O CSV exportado abre direito no Excel do contador e no Google Sheets?

**Plano curto de validação:**
- **Quem entrevistar:**
  - 5 pessoas físicas de rendas diferentes, sendo pelo menos 2 que não sabem a senha do próprio Gmail;
  - 3 MEIs que vendem fiado;
  - 1 contador;
  - 1 pessoa que usa leitor de tela.
- **Teste 1:** no celular da própria pessoa, sem ajuda, cronometrado: "Entre no app e anote o gasto de hoje". Medir quantas passam da tela de entrar e em quanto tempo.
- **Teste 2, para quem vende:** "Anote uma venda fiado da cliente Maria e mande a cobrança pra ela no WhatsApp".
- **Teste 3, com o contador:** "Baixe a planilha e abra no seu Excel". Ver se vem em colunas.
- **Teste 4, com quem usa leitor de tela:** abrir o app com o TalkBack ou o VoiceOver ligado e lançar um gasto.
