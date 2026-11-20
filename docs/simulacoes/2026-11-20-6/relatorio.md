# Simulação de usuários do Budget App — simulação 10: Conta e sincronização [especulação]

2026-11-20 · 16 personas novas · foco: proposta de conta opcional com servidor (rumo da branch `deploy-server`, que ainda não tem backend): as pessoas criariam conta? · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: APROVADO

Condição de parada (texto exato do pré-compromisso):

> "Se 8 ou mais das 16 disserem que NÃO criariam conta, mesmo vendo as garantias (exportar, apagar, quem acessa), REPROVADO: não vale construir servidor agora."

**Não disparou: 6 de 16 responderam `CONTA: não` (o limite era 8).** 10 criariam a conta no primeiro mês. [especulação]

- **Quem não criaria:** as 4 personas Céticas (Rosângela, Antônia, Genival, Fernando), a diarista sem e-mail próprio (Maria das Dores) e a usuária de planilha do Google (Thaís). Motivo dominante: **código por SMS parece golpe** e **o criador consegue ver os dados, sem ninguém de fora conferindo**.
- **Como entrariam:** 8 por e-mail, 2 por celular. Quase todos recusam o número porque "já troquei de chip duas, quatro vezes".
- Nota média: **5,31** na Fase 4, a mais alta das 10 simulações. Usaria: 5 sim, 11 talvez. Recomendaria: 3 sim, 12 talvez, 1 não.
- **Na rodada 3, com a proposta revisada** (sem SMS, "Entrar com Google", criptografia de ponta a ponta com frase de 12 palavras, responsável LGPD com nome, revisão de universidade, funciona sem internet), **12 de 16 criariam** e a nota média subiu para **6,38**. Thaís e Fernando passaram para "sim"; os 4 que ficaram de fora são os que a frase de 12 palavras assusta ou que esperam a revisão publicada.

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se 8 ou mais das 16 disserem que NÃO criariam conta, mesmo vendo as garantias (exportar, apagar, quem acessa), REPROVADO: não vale construir servidor agora."

Definição operacional, fixada agora: a experiência é revelada em 4 fases (problema → produto de hoje → proposta da conta com garantias → riscos). Ao fim da Fase 3, depois de ver a proposta e as garantias, cada persona escreve `CONTA: sim | não` (sim = criaria a conta de verdade no primeiro mês em que ela existisse). Se 8 ou mais responderem "não", o resultado é REPROVADO. A resposta é gravada na Fase 3 e não muda na Fase 4 (riscos), que serve para medir a fragilidade do "sim".

### Espectro e lentes (distribuição padrão da skill, com peso em quem perde dados e em céticos)

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | jovem CLT organizado, troca de celular todo ano | Power user |
| 2 | Pessoa física | endividada; celular com memória cheia que já perdeu fotos e conversas | Pragmático |
| 3 | Pessoa física | renda variável (motorista de app); o celular é ferramenta de trabalho | Pragmático |
| 4 | Pessoa física | desconfiada; já caiu num golpe de Pix ou de WhatsApp clonado | Cético |
| 5 | Pessoa física | celular simples, não tem e-mail próprio (usa o do filho) | Indiferente |
| 6 | Pessoa física | idosa com baixa visão; o neto configura o celular | Cético |
| 7 | Pessoa física | curinga: casal que quer o mesmo orçamento nos dois celulares | Power user |
| 8 | Pequeno negócio / MEI | vende doce pelo Instagram e WhatsApp; usa o celular e o notebook da filha | Pragmático |
| 9 | Pequeno negócio / MEI | eletricista que trabalha por serviço | Indiferente |
| 10 | Pequeno negócio | comércio com funcionário, já usa planilha | Power user |
| 11 | Pequeno negócio / MEI | só confia no app da maquininha e do banco | Cético |
| 12 | Quem já usa outra ferramenta | planilha do Google com fórmulas (já está "na nuvem") | Power user |
| 13 | Quem já usa outra ferramenta | usou Mobills/Organizze com conta e largou | Indiferente |
| 14 | Quem recomenda | contador que atende MEIs | Cético |
| 15 | Quem recomenda | educadora financeira que indica apps no Instagram | Pragmático |
| 16 | Quem cuida do dinheiro da casa | mãe que administra o orçamento da família e ajuda o filho adulto | Indiferente |

Lentes: Power user 4, Pragmático 4, Cético 4, Indiferente 4.

### Método

- Fase 1: problema às cegas. Fase 2: produto como é hoje (igual à simulação 7). Fase 3: a proposta da conta, descrita honestamente (inclusive "o criador tecnicamente consegue ver os dados"), com as garantias pedidas na simulação 9. Fase 4: riscos.
- Saída: `NOTA`, `BLOQUEIO`, `USARIA`, `CONTA` (Fase 3), `COMO` (celular | e-mail | não criaria), `MUDARIA_COM_RISCOS` (a Fase 4 faria desistir? sim | não), `RECOMENDARIA` (sim | talvez | não).
- Grupo: 3 rodadas no "Finanças em Dia – PE".
- Limitação: proposta descrita, não usada; pessoas tendem a aprovar recursos descritos mais do que os usam.

## Quem cria conta, e por quê [especulação]

| Grupo | Personas | Conta (F3) | Conta (R3, proposta nova) | Motivo principal |
|---|---|---|---|---|
| Já perderam dados e não têm medo de golpe | Gabriel, Josefa Maria, Cleiton, Rafael, Elisângela, Wellington, Sandra, Diego, Maria Aparecida | 9 sim | 9 sim | "perder tudo de novo" pesa mais que o risco do servidor |
| Recomendadores | Priscila (educadora), Fernando (contador) | 1 sim, 1 não | 2 sim | Priscila: só com dado de teste até a revisão sair; Fernando: entra quando o criador não consegue mais ler os dados |
| Usuária técnica de planilha | Thaís | não | sim | "era exatamente o que eu pedi: criptografia, responsável e revisão de fora" (mas só cria depois da revisão publicada) |
| Já caíram em golpe e/ou dependem de alguém | Rosângela, Antônia, Genival, Maria das Dores | 4 não | 4 não | código por SMS, "um homem só, sem empresa"; na R3, a frase de 12 palavras assusta 3 delas |

## O que pesa (do mais citado ao menos) [especulação]

| # | Barreira | Quem citou | Como a proposta revisada respondeu |
|---|---|---|---|
| 1 | **O criador consegue ver os dados e ninguém confere** | 10 de 16 (Gabriel, Rafael, Thaís, Fernando, Rosângela, Antônia, Genival, Priscila, Sandra, Diego) | criptografia de ponta a ponta + revisão de universidade: convenceu Thaís e Fernando |
| 2 | **Código por SMS parece golpe** | 8 (Maria das Dores, Antônia, Genival, Rosângela, Maria Aparecida, Josefa, Elisângela, Cleiton) | trocar SMS por e-mail/Google aliviou todos, mas não bastou para os 4 que seguem "não" |
| 3 | **Número de celular muda; perder o chip é perder a conta** | 11 (quase todos os que escolheram e-mail) | e-mail de reserva + Google |
| 4 | **Projeto de uma pessoa, sem CNPJ, empresa ou endereço** | 6 (Rosângela, Genival, Fernando, Wellington, Antônia, Thaís) | responsável com nome e cidade ajudou; CNPJ continua pedido por Rosângela e Wellington |
| 5 | **LGPD: quem é o controlador?** | Fernando, seguido por Sandra, Priscila e Rosângela | responsável nomeado na política de privacidade: atendeu Fernando |
| 6 | **Funcionar sem internet** | Wellington, Cleiton, Diego | atendido na proposta revisada; citado como decisivo por Cleiton e Wellington |
| 7 | **Separar o que o funcionário vê** | Sandra | não respondido (é o tema da simulação 9) |
| 8 | **Continuar grátis** | Diego ("não vale cobrar depois, igual o Mobills") | mantido |

## A frase de 12 palavras: resolve um medo e cria outro [especulação]

A criptografia de ponta a ponta trouxe de volta os dois céticos técnicos (Thaís, Fernando), mas **assustou 7 de 16**:

- **Ajuda (7):** Gabriel, Rafael, Thaís, Fernando, Priscila, Sandra, Rosângela. Quase todos usam gerenciador de senhas ou guardam papel em pasta.
- **Assusta (7):** Josefa Maria, Maria das Dores, Antônia, Genival, Elisângela, Diego, Maria Aparecida. "Perdi até a senha do Hotmail no papel"; "se perder a frase, perdeu tudo, igual as fotos do meu marido".
- **Tanto faz (2):** Cleiton e Wellington ("tiro foto e mando pro meu zap").

Quatro dos que acham que assusta **continuam "sim" só porque um filho ou filha vai guardar a frase** (Josefa, Maria Aparecida, Elisângela, Diego). Três dos quatro "não" finais citam a frase como motivo. A própria Priscila alertou: "pra seguidora é risco: perdeu celular e frase, perdeu tudo".

Leitura: para este público, **perder dados é o medo número 1** (10 de 16 já perderam). Uma criptografia que transforma "perdi o celular" em "perdi tudo para sempre" pode piorar o problema que a conta deveria resolver. A recuperação precisa ser possível sem decorar nada: por exemplo, uma **pessoa de confiança** (filho, filha) que ajuda a recuperar, ou um **segundo aparelho**. [especulação]

## Dinâmica do grupo [especulação]

- **Rodada 1 virou campanha antigolpe:** 12 das 16 mensagens avisam "ninguém passa código pra ninguém".
- **Fernando (contador) foi a voz mais citada** na rodada 2 (11 de 15): "quem é o controlador na LGPD?", "sem criptografia e sem alguém de fora conferindo, não entra dado de cliente". Ninguém mudou de lado, mas Sandra passou a dizer que subiria "só o valor do fiado, sem nome de cliente", e Priscila, "só dado de teste".
- **A proposta revisada da rodada 3 respondeu exatamente às objeções de Fernando e Thaís**, e os dois mudaram para "sim". A nota média subiu de 5,12 para 6,38, a maior variação positiva de todas as simulações.
- **Condição repetida por 8 personas: "quando sair o resultado da revisão publicado"**. A revisão externa é promessa; várias adesões estão penduradas nela.
- **"Entrar com Google" virou o caminho preferido** (10 dos 12 que criariam na R3; os outros 2 escolheram e-mail): "Google eu confio", "meu Gmail já tá no celular".

## Sinais adversariais

- **Rosângela (técnica de enfermagem, perdeu R$ 1.850):** "Pedir número de celular pra site de uma pessoa só, sem empresa nem endereço?" Continua "não" mesmo com a proposta nova: "a universidade ainda é 'vou pedir'".
- **Genival (mercadinho, perdeu R$ 4.300 com acesso remoto):** "Site de uma pessoa só, que consegue ver meus lançamentos e pede número pra mandar código? Medo." Na R3: "frase de 12 palavras me assusta, eu perco senha de tudo".
- **Antônia (73, baixa visão, perdeu R$ 2.700):** "Quem é esse rapaz? Sem a filha do meu lado, eu desligo." Só criaria "se minha filha cuidar da conta".
- **Maria das Dores (sem e-mail próprio):** "Eu não tenho e-mail nem sei o que é Google." A conta, em qualquer versão, não existe para ela sem o filho.
- **Fernando (contador):** mesmo convencido, cria "com dado de teste, até sair o relatório publicado" e quer saber "quem opera a nuvem".
- **Thaís (planilha):** só migra quando "o código do servidor for aberto" e a revisão sair.

## Sinal de alerta de viés

- "CONTA: sim" em **10 de 16 (62%)** na Fase 3 e **12 de 16 (75%)** na R3. Abaixo do alerta de 80%, mas é a maior aprovação das 10 simulações. **Desconfie:** é a avaliação de uma proposta descrita, não de um produto usado. Pessoas aprovam recursos no papel e não criam a conta na hora de verdade.
- **Nenhuma das 16 mudou de ideia com os riscos da Fase 4** (`MUDARIA_COM_RISCOS: não` em 16 de 16). Isso é suspeito: provavelmente as personas ficaram ancoradas na resposta da Fase 3. Os riscos deveriam ter derrubado pelo menos uma.
- A proposta revisada foi apresentada pelo próprio criador, no grupo, respondendo às críticas de cada um. Isso tende a gerar boa vontade que não existiria num anúncio frio.
- A amostra foi construída para ser difícil (10 perderam dados, 8 caíram em golpe). Mesmo assim, perder dados empurra para a conta mais do que o golpe afasta: isso pode ser verdade ou efeito da amostra.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer |
|---|---|---|---|---|---|---|
| 1 | Geral | **Construir a conta opcional** (o resultado aprova), começando por backup e sincronização entre aparelhos, antes do compartilhamento | adicionar | 10–12 de 16 criariam; perder dados é o medo número 1 | 12 | branch `deploy-server` |
| 2 | Geral | **Sem SMS.** Entrar com e-mail (código) ou "Entrar com Google"; e-mail de reserva | adicionar | SMS = golpe; chip muda | 13 | `deploy-server` (auth) |
| 3 | Geral | **Criptografia de ponta a ponta**, mas com **recuperação sem decorar nada**: pessoa de confiança, segundo aparelho, ou frase guardada automaticamente no Google Drive/iCloud da pessoa | adicionar | trouxe os céticos técnicos, mas a frase assustou 7 | 16 | `deploy-server` + cliente |
| 4 | Geral | **Responsável LGPD nomeado**, política de privacidade curta, "exportar tudo" e "apagar a conta" visíveis antes de criar | adicionar | pergunta de Fernando; condição de 6 | 6 | `AboutPage.jsx` + termos |
| 5 | Geral | **Revisão externa publicada antes do lançamento**, não depois; código do servidor aberto | adicionar | 8 condicionam a adesão a isso | 8 | repositório + página "Segurança" |
| 6 | Geral | **Funcionar sem internet** (PWA) também com conta, sincronizando quando o sinal voltar | adicionar | decisivo para motorista e eletricista; já pedido na sim. 8 | 3 (+6 na sim. 8) | `vite.config.js`, service worker |
| 7 | Geral | **Página e mensagem antigolpe**: "nunca pedimos o código por telefone ou WhatsApp", com o mesmo texto no e-mail do código | adicionar | o grupo inteiro virou campanha antigolpe | 12 | e-mail de login, `AboutPage.jsx` |
| 8 | Geral | **Continuar sem conta como primeira opção**, sem empurrar a conta | manter | 4 não criariam em nenhuma versão; para eles, a cópia no aparelho é o caminho | 4 | `BackupBanner.jsx` |
| 9 | Geral | **"Conta da família"**: o filho ou a filha cria e guarda a recuperação para o pai ou a mãe | adicionar | Antônia, Maria das Dores, Maria Aparecida, Josefa | 4 | `deploy-server` |
| 10 | Negócio | **Papéis no negócio** (funcionário não vê resultado) junto com a conta | adicionar | Sandra; ver sim. 9 | 1 (+4 na sim. 9) | `BusinessModule.jsx` + servidor |

## Comparação com o MiroFish

Sem execução do MiroFish nesta rodada.

## O que só usuários reais respondem

1. **Taxa real de criação de conta**: colocar o botão "Criar conta (opcional)" para quem já usa o site e medir quantos criam em 30 dias. A simulação diz 62–75%; o mercado costuma mostrar bem menos.
2. **Frase de recuperação**: testar com 5 pessoas acima de 50 anos se conseguem guardar e usar a recuperação. Comparar "frase de 12 palavras" com "pessoa de confiança".
3. **E-mail versus Google**: quantas pessoas de baixa renda têm um Gmail que sabem abrir? Maria das Dores não tem e-mail; Genival "nem abre aquele Gmail".
4. **Golpe**: o e-mail com o código vai ser imitado? Testar se as pessoas reconhecem o e-mail verdadeiro.
5. **Revisão externa**: quanto custa e quem faria (universidade, grupo de segurança local); sem ela, 8 adesões ficam em espera.
6. **Custo do servidor**: quanto custa manter grátis para mil usuários com backup diário, e o que acontece se crescer.
