# Budget App (React + Vite)

Controle de dinheiro de casa e de pequeno negócio (MEI), feito para quem nunca usou um app de finanças. É gratuito, não tem propaganda, não pede cadastro e **não envia nada para servidor**: os dados ficam só no navegador do aparelho.

Site publicado: <https://luandersonarlindo.github.io/budget-app-vite/> (GitHub Pages). Endereço novo, na Vercel: <https://budget-app-vite-chi.vercel.app/> (a versão nova aparece depois do merge na `main`).

## O que o app faz

**Dinheiro de casa**
- Primeira tela com uma pergunta só: "Quanto entra neste mês?", com microfone para falar o valor.
- Lançamento rápido numa linha ("mercado 52,30"), digitado ou falado.
- Tipos de gasto da vida real (Contas da casa, Mercado e comida, Transporte, Dívidas e parcelas, Lazer, Guardar, ou os seus), com limite opcional; o lançamento rápido adivinha o tipo pela palavra ("pão" vai para Mercado). Quem já usava fica com os tipos de antes.
- "Ver um exemplo antes, sem criar conta" na vitrine: abre o app com um mês e um negócio de mentira, só num aparelho sem lançamentos. Ao sair ou criar a conta, o exemplo é apagado.
- Entrar sem senha: "Não lembro a senha: receber um código no e-mail" manda 6 números que valem 10 minutos (só para contas que já existem; o código fica embaralhado no banco).
- Voltou depois de dias sem anotar? "Quanto você gastou nesses dias?" pede um total só (com "Pular"), que entra como "Gastos de 12 a 14/12".
- Retrato do mês na virada (entrou, gastou, sobrou, onde mais foi e o mês anterior), com botão para mandar no WhatsApp; depois fica no "Mais" da tela do mês.
- Negócio:
  - **DAS do MEI mês a mês** (aba "DAS"): pagos, a vencer e atrasados, com filtro, "Já paguei" com a data e "Desfazer"; link para o Portal do Empreendedor e lembrete todo dia 20 na agenda. Não calcula valor nem multa.
  - **Lucro de verdade:** "Retirei para casa" fica fora dos gastos; o resumo mostra quanto ficou no negócio e o que falta para o lucro ser real.
  - **Fiado pago em partes** e encomenda com sinal: cobra só o que falta.
  - **Fechar o dia** com o gasto do dia e a taxa da maquininha (guardada uma vez).
  - **Quem atendeu e comissão:** a venda guarda quem atendeu e a gorjeta (que não entra nas vendas); "Quem atendeu" calcula a comissão de cada um e anota como gasto com um toque.
  - **Cartão parcelado:** venda em 2 a 12 vezes; "Quem me deve" mostra quanto ainda cai em cada mês.
  - **Semana a semana:** vendas menos gastos de cada semana, de segunda a domingo.
  - **Teto do MEI** no relatório do ano (aviso a partir de 80%, proporcional no ano em que abriu) e faturamento separado em comércio e serviço para a declaração anual.
- **Dividir com alguém** (em "Minha conta"): a casa com quem mora junto ou o negócio com sócio e caixa, cada um no próprio celular, por convite no WhatsApp. Em casa, todo gasto é "Só meu" até a pessoa escolher "Dividido"; no negócio, um histórico que ninguém apaga mostra quem lançou, mudou e apagou; o caixa só lança vendas; o contador só lê e baixa a planilha. O histórico e os gastos divididos da casa saem em planilha e em PDF, com quem lançou e quando. A parte dividida sobe trancada (o servidor não lê). Ainda sem revisão de segurança de fora.
- **Metas** (em "Dinheiro de casa", botão "Metas"): quanto falta e em que mês chega, pelo valor que a pessoa pretende guardar por mês ou pelo ritmo de verdade; "Guardei" pode entrar também no mês, em "Guardar".
- **Dívidas** (botão "Dívidas"): qual pagar primeiro (juros mais alto), em que mês cada uma acaba e aviso quando os juros passam do que se paga; "Paguei" pode entrar também no mês.
- **O que entrou no mês** com várias fontes (salário, bico, benefício) e o dia do pagamento; mostra quanto dá para gastar por dia até lá.
- **Ajudei ou emprestei:** entra como gasto, e o que voltar diminui o gasto. Sem cobrança.
- **Trazer o extrato ou uma planilha:** CSV do Nubank, Inter, BB e Itaú, OFX de qualquer banco e planilha com data, descrição e valor, com o passo a passo de cada banco.
- Tela do mês enxuta: "Sobra no mês" em cima, uma linha por tipo e o resto (extrato, dividir, lembretes) no botão "Mais".
- Contas a pagar com vencimento e conta fixa que se repete.
- Compra parcelada ("geladeira 3 de 12 250"), que passa sozinha para os meses seguintes e mostra quanto ainda falta.
- Mês novo automático no primeiro acesso do mês, já com as contas fixas e as parcelas.
- "Dividir as contas": quem pagou o quê e o acerto do mês entre duas pessoas ("Thaís deve R$ 80,00 a Rafael").
- Importar extrato do banco (CSV).

**Meu negócio**
- Vendas e gastos por período, frase longa no lançamento rápido ("vendi 3 marmitas de 18 pra Joana fiado").
- "Fechar o dia" por dinheiro, Pix e cartão, ou o total da semana depois de dias sem anotar.
- Fiado ("Quem me deve") com cobrança pelo WhatsApp.
- Produto e custo em cada venda, com "Lucro por produto".
- Relatório do ano para a declaração do MEI (DASN-SIMEI).
- Gráficos de evolução e Pareto ("de onde vem / para onde vai mais dinheiro").

**Nos dois**
- Funciona sem internet depois do primeiro acesso e pode ser instalado na tela inicial (PWA).
- Avisos no celular (conta vencendo, fiado) e lembretes na agenda (.ics), com texto neutro por padrão: sem nome nem valor na tela bloqueada.
- Resumo da semana para mandar no WhatsApp.
- Cópia de tudo num arquivo, com senha opcional (AES-GCM), e "Restaurar cópia" que junta lançamento por lançamento.
- PIN opcional para abrir o site, pedido de novo ao voltar de outro app, e botão "Sair rápido", para celular dividido.
- O app oferece, uma vez cada e sem ligar sozinho, o PIN, a cópia automática e um lembrete diário; num aparelho novo, avisa que a conta tem uma cópia.
- Letra grande (4 tamanhos), "Tela escura" com nome, botões com texto e contraste WCAG AA.

O que foi pedido, entregue e adiado está em [`docs/requisitos.md`](docs/requisitos.md) (seção "Situação").

## Telas e endereços

| Endereço | O que mostra |
|---|---|
| `/` | A **vitrine**, sempre. Quem já tem lançamentos no aparelho ou entrou na conta vê "Abrir o app"; quem chega pela primeira vez vê "Criar conta grátis" (`/entrar?modo=criar`) |
| `/entrar` | Entrar, criar conta, esqueci a senha e nova senha, com painel da marca ao lado no computador (modelo do Formandos) |
| `/privacidade` e `/termos` | Política de Privacidade e Termos de Uso (LGPD), públicos, sem login |
| `/quem-responde` | Quem faz e responde pelo app, quem paga, onde ficam os dados, quem conferiu a segurança e como levar tudo embora (RNF-16), público, sem login |
| `/dashboard` | O app. **Exige login** (Google ou e-mail e senha). Sem internet, abre para quem já entrou neste aparelho nos últimos 30 dias (`src/utils/sessionCache.js`); a API continua exigindo a sessão de verdade. No site antigo (GitHub Pages, sem API), abre sem login |

Os endereços antigos continuam funcionando: `/app` vira `/dashboard` e `/conheca` vira `/`. O app instalado na tela inicial abre direto em `/dashboard` (`start_url` do manifest). No GitHub Pages, que não tem redirecionamento de rotas, o workflow publica uma cópia do `index.html` como `404.html`.

A vitrine usa **Anime.js** no modelo do Formandos:
- o conteúdo aparece completo sem animação, e o movimento só se soma a ele;
- quem pede "menos movimento" no sistema vê a página parada e nem baixa o Anime.js;
- a vitrine, a tela de entrar e o Anime.js são arquivos separados (cerca de 23 KB compactados no total), que o app do dia a dia não baixa.

Se um desses arquivos não carregar (por exemplo, sem internet na primeira visita), o app abre no lugar.

## Tecnologias

- **React 19** e **Vite 7**.
- **Anime.js** nas animações da vitrine (`src/components/showcase`).
- **Tailwind CSS v4** com **shadcn/ui + Radix UI**.
- **Recharts** para os gráficos.
- **localStorage** para os dados; **IndexedDB** só para a lista de avisos que o service worker lê.
- **API (em construção, `docs/plano-deploy.md`):** **Better Auth** (login com Google e e-mail com senha), **Nodemailer** (e-mails por SMTP), **Hono** numa Function da Vercel, **PostgreSQL** (Neon em produção, Docker no desenvolvimento) pelo driver **`pg`**, só com consultas parametrizadas, e **Zod** para validar o que chega.
- APIs do navegador, sem biblioteca extra: Service Worker, Notifications, Periodic Background Sync, Web Crypto (`crypto.subtle`), Web Speech (reconhecimento de voz, no microfone), Web Share.

## Como executar

Pré-requisito: Node.js 20 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:5173
```

Com Docker (branch `docker-local`), sobem três serviços:

```bash
docker compose up --build   # --build na primeira vez e quando o package.json mudar
```

| Serviço | Endereço | O que é |
|---|---|---|
| `app` | http://localhost:5173 | o site (Vite), que repassa `/api` para a API |
| `api` | http://localhost:5173/api/health | a API (`server/dev.js`); cria as tabelas ao subir e reinicia ao salvar `server/` |
| `db` | `127.0.0.1:5435` | Postgres 16 só para desenvolvimento (usuário, senha e banco `budget`) |
| `mail` | http://localhost:8026 | caixa de e-mail de teste (Mailpit): os e-mails de confirmação e de senha chegam aqui |
| `backup` | `db/backups/` | cópia diária do banco (local; ou do Neon, com `BACKUP_DATABASE_URL` no `.env`, conexão direta) |

Fora do Docker: `npm run dev` para o site e, em outro terminal, `npm run api` com as variáveis do `.env.example` (copie para `.env.local`).

Build de produção:

```bash
npm run build && npx vite preview                     # como na Vercel, na raiz "/"
BASE_PATH=/budget-app-vite/ npm run build && npx vite preview --base /budget-app-vite/   # como no GitHub Pages
```

O caminho base vem da variável `BASE_PATH` (padrão `/`). O workflow do GitHub Pages define `BASE_PATH=/budget-app-vite/`; a Vercel não precisa definir nada.

### Comandos úteis

| Comando | O que faz |
|---|---|
| `npm run dev` | site em modo de desenvolvimento |
| `npm run api` | API local (`server/dev.js`, porta 3001) |
| `npm run build` | migração (`prebuild`) e build de produção |
| `npm run db:migrate` | cria ou atualiza as tabelas (`server/schema.sql`) no `MIGRATION_DATABASE_URL` |
| `scripts/backup.sh` | cópia do banco (`pg_dump`, 30 dias de guarda); no Docker roda todo dia pelo serviço `backup` |
| `scripts/restore-check.sh <arquivo> [origem]` | restaura a cópia num banco descartável e compara as contagens |
| `npm test` | testes (Vitest) |
| `npm run lint` | lint |
| `npm run contrast` | mede o contraste (WCAG) dos tokens de cor nos dois temas; falha abaixo de 4,5:1 (`docs/DESIGN.md`) |

## ☁️ Deploy na Vercel

O site é estático e a API é uma Function da Vercel (`api/index.js`), que entrega todo `/api/*` ao app Hono. O `vercel.json` já traz tudo:
- o framework (Vite), o build (`npm run build`) e a pasta `dist`;
- o redirecionamento de `/api/*` para a Function, e do resto para o `index.html`;
- os cabeçalhos de segurança;
- o cache certo para o service worker e para os arquivos do build.

### Criar o projeto

1. Em [vercel.com/new](https://vercel.com/new), importe o repositório `luandersonarlindo/budget-app-vite`.
2. **Framework Preset:** Vite (vem do `vercel.json`). Não mude o comando de build nem a pasta de saída.
3. **Nome do projeto:** `budget-app-vite`. Como `budget-app-vite.vercel.app` já estava ocupado, a Vercel deu **`https://budget-app-vite-chi.vercel.app`**. Esse endereço vai para o `VITE_MOVED_TO` do workflow do GitHub Pages e, na etapa de login, para o `BETTER_AUTH_URL`.
4. **Production Branch:** `main` (em *Settings > Git*). As outras branches viram *previews*, cada uma com um endereço próprio.
5. Não há variáveis de ambiente nesta etapa. Não defina `BASE_PATH` na Vercel: o site fica na raiz.

### Prévias (outras branches)

**As branches `docker-local` e `simulacoes-usuarios` não geram prévia** (`vercel.json` > `git.deploymentEnabled`, desde 2026-11-29). Uma branch nova também precisa entrar nessa lista **antes** do primeiro push. Antes de cada build, o `prebuild` roda a migração no banco do `MIGRATION_DATABASE_URL`. Se as variáveis de Preview apontarem para o Neon de produção, uma prévia mexeria no banco de produção com código que ainda não está na `main`. O trabalho do dia a dia fica no Docker local, que usa só o Postgres do container. A exceção é o serviço `backup`, que só lê o Neon para fazer a cópia.

As outras branches enviadas ao GitHub ganham uma prévia, no endereço `https://budget-app-vite-git-<branch>-luanderson.vercel.app`. A Vercel protege as prévias com login (*Deployment Protection > Vercel Authentication*): só abre para quem está logado na conta. Para testar no celular:
- entre na Vercel pelo navegador do celular; ou
- use o botão **Share** da prévia no painel, que gera um link de acesso temporário.

Não desligue a proteção só para testar. O manifest é pedido com `crossorigin="use-credentials"`, para o convite de instalar funcionar também na prévia protegida.

### Cabeçalhos de segurança (`vercel.json`)

| Cabeçalho | Valor | Por quê |
|---|---|---|
| `Content-Security-Policy` | só `'self'`; estilos inline liberados; `frame-ancestors 'none'` | o app não carrega nada de fora. Os estilos inline são dos gráficos (Recharts) e dos componentes Radix |
| `X-Frame-Options` | `DENY` | ninguém coloca o site dentro de outro (clickjacking) |
| `X-Content-Type-Options` | `nosniff` | o navegador não "adivinha" o tipo dos arquivos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | links para o WhatsApp e o Google não levam o endereço completo |
| `Permissions-Policy` | microfone só no próprio site; câmera, localização e pagamento desligados | o microfone é do lançamento falado |
| `Strict-Transport-Security` | 2 anos, com subdomínios | sempre HTTPS |
| `Cross-Origin-Opener-Policy` | `same-origin` | isola a janela do site |

O `sw.js` vai com `Cache-Control: no-cache`, para o celular pegar logo a versão nova do service worker. Os arquivos de `/assets/` têm hash no nome e vão com cache de um ano.

Se um dia o site passar a carregar algo de fora (uma fonte, um script, a API em outro domínio), a CSP vai bloquear e o console mostra `Refused to load...`. Nesse caso, acrescente a origem na diretiva certa do `vercel.json` (`connect-src` para a API, `font-src` para fontes).

### Conta e login (Better Auth)

A conta é **opcional**: sem ela, o app funciona igual, só no aparelho. "Minha conta", no menu, aceita Google ou e-mail com senha:
- A conta só vale depois de clicar no link de confirmação enviado por e-mail.
- O mesmo envio serve para "Esqueci a senha", e é por ele que quem entrou com Google cria uma senha na mesma conta.
- Um Google já verificado não se junta a uma conta local não verificada (proteção padrão do Better Auth).


#### Cópia automática (cofre criptografado)

Em "Minha conta > Cópia automática na conta":
- **Ligar**: o aparelho cria uma chave (AES-GCM 256) e um **código de recuperação** de 32 caracteres, mostrado uma vez só.
- **Sincronizar**: a cada mudança, a cópia sobe trancada com essa chave. O servidor guarda só o pacote cifrado (`vault`) e a chave embrulhada pelo código (`key_wrap`, PBKDF2-SHA-256). Ninguém no servidor consegue abrir.
- **Aparelho novo**: entra na conta e destrava com o código de recuperação, com um **código temporário** mostrado num aparelho já ligado ("Ligar outro aparelho": vale 15 minutos e funciona uma vez) ou com o código de uma **pessoa de confiança** (RF-43: até 3, sem prazo; a pessoa não vê os lançamentos).

Regra para os apagados não voltarem (`src/utils/sync.js`):

| Situação | O que acontece |
|---|---|
| Mudou só aqui | envia a versão daqui |
| Mudou só na conta | substitui a daqui |
| Mudou nos dois | junta lançamento por lançamento; só nesse caso um apagado pode voltar |

Os dados do aparelho ficam marcados com a conta dona (`dataOwner`): outra conta no mesmo aparelho não sincroniza nem mistura nada. Sem o código de recuperação e sem nenhum aparelho ligado, a cópia não tem como ser aberta.

#### Minha conta (etapa 6)

- **Aparelhos conectados**: as sessões abertas ("Chrome no Android", "Safari no iPhone"…), com "Desconectar" e "Desconectar todos os outros".
- **Baixar tudo o que a conta guarda** (`GET /api/account/export`): dados da conta, formas de entrar, sessões, a cópia cifrada e os embrulhos, sem a chave aberta.
- **Apagar a conta** (`DELETE /api/account`, exige digitar APAGAR): apaga login, sessões, cópia e códigos de uma vez, e opcionalmente os lançamentos do aparelho.
- **Celular de outra pessoa?**: "Sair e apagar os lançamentos deste aparelho".
- **Proteção do celular compartilhado**: os lançamentos do aparelho pertencem à primeira conta que entrou nele. Se outra conta entrar, o app não os mostra: oferece sair ou apagar os lançamentos daqui (digitando APAGAR).

#### Variáveis de ambiente na Vercel

Em *Settings > Environment Variables*, marque **Production** e **Preview** em todas:

| Nome | Valor |
|---|---|
| `DATABASE_URL` | String **com pool** do Neon (host com `-pooler`) |
| `MIGRATION_DATABASE_URL` | String **direta** do Neon (sem `-pooler`) |
| `BETTER_AUTH_SECRET` | `openssl rand -base64 32`. **O mesmo valor** em Production e Preview: trocar a chave invalida todas as sessões e ninguém consegue entrar |
| `BETTER_AUTH_URL` | `https://budget-app-vite-chi.vercel.app` (sem barra no final) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Do Google Cloud Console (opcional: sem elas, o botão do Google some) |
| `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `587` |
| `SMTP_USER` / `SMTP_PASS` | o Gmail que envia / a **senha de app** (nunca a senha normal da conta) |
| `EMAIL_FROM` | `Budget App <seu@gmail.com>` |

`LAN_ORIGIN` **não** vai para a Vercel: existe para o acesso pelo IP da rede local em desenvolvimento.

Nas prévias, o login usa o endereço da própria prévia (`VERCEL_BRANCH_URL`), então os links dos e-mails abrem nela.

#### Google Cloud Console

1. Em [console.cloud.google.com](https://console.cloud.google.com/), crie um projeto e configure a **tela de consentimento OAuth** (externa; nome "Budget App"; só os escopos `openid`, `email` e `profile`).
2. Em *Credenciais > Criar credenciais > ID do cliente OAuth*, escolha **Aplicativo da Web**.
3. Em *URIs de redirecionamento autorizados*, cadastre exatamente:
   ```
   https://budget-app-vite-chi.vercel.app/api/auth/callback/google
   http://localhost:5173/api/auth/callback/google
   ```

O Google não aceita o padrão `*.vercel.app`, e cada prévia tem um endereço diferente. Por isso o código **desliga o Google fora de produção** (`VERCEL_ENV !== "production"`): na prévia o botão some e o e-mail com senha continua valendo. Sem esse desvio, a prévia cairia em `Error 400: redirect_uri_mismatch`.

#### Envio de e-mail (Gmail)

1. Ative a verificação em duas etapas na conta que vai enviar os e-mails.
2. Gere uma *senha de app* em [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) e use-a em `SMTP_PASS`.
3. Contas institucionais (Google Workspace) podem ter esse recurso bloqueado. Nesse caso, use um Gmail pessoal.

Sem `SMTP_HOST`, o e-mail não é enviado: o texto, com o link, aparece só no log do servidor. Quem cria conta por e-mail e senha não recebe o link e não consegue entrar. No Docker, os e-mails vão para a caixa de teste em http://localhost:8026 (Mailpit).

#### A migração roda sozinha na compilação

O `prebuild` chama `server/migrate.mjs`, que antes do build aplica:
1. as tabelas do Better Auth (`user`, `session`, `account`, `verification` e `rateLimit`), pelo próprio pacote;
2. o `server/schema.sql` (cofre e chaves), numa transação, já ligado à tabela `user` (apagar a conta apaga o cofre).

As duas etapas podem rodar várias vezes. Se o `MIGRATION_DATABASE_URL` faltar, o `prebuild` avisa e segue; na Vercel ele é obrigatório.

#### Sobre as origens confiáveis

Toda chamada autenticada carrega o cabeçalho `Origin`, e o Better Auth recusa com **403 Invalid origin** qualquer origem fora da lista. `server/auth.js` monta essa lista **somando** (nunca substituindo) a origem do `BETTER_AUTH_URL`:
- a da própria prévia;
- `https://*.vercel.app`, `http://localhost:5173` e o `LAN_ORIGIN`, só fora de produção.

### Mudança de endereço

Os dados ficam no `localStorage`, que é preso ao endereço. Quem usa o site em `luandersonarlindo.github.io/budget-app-vite/` **não vê os dados** no endereço da Vercel até salvar uma cópia lá ("Salvar cópia de tudo") e restaurar aqui ("Restaurar cópia"). O GitHub Pages continua no ar durante a mudança, com um aviso fixo no topo:
- o texto "O Budget App mudou de endereço";
- o botão "Salvar cópia agora" e o link para o endereço novo;
- os três passos para levar os dados.

O aviso aparece porque o workflow define `VITE_MOVED_TO` no build. Se a Vercel der outro nome ao projeto, troque esse valor no `.github/workflows/jekyll-gh-pages.yml`. No endereço novo, quem chega sem dados vê na tela inicial como trazer a cópia do endereço antigo.

### Diagnóstico rápido

| Sintoma | Causa provável |
|---|---|
| Tela branca e erro 404 em `/budget-app-vite/assets/...` | `BASE_PATH` definido na Vercel. Apague a variável e publique de novo. |
| Tela branca no GitHub Pages, com 404 em `/assets/...` | O workflow perdeu o `BASE_PATH: /budget-app-vite/` no passo de build. |
| `Refused to load ... because it violates the Content Security Policy` | Algo novo vindo de fora. Acrescente a origem na diretiva certa do `vercel.json`. |
| A versão nova não aparece no celular | O service worker antigo ainda está ativo. Feche todas as abas do site e abra de novo; o `sw.js` sem cache resolve na visita seguinte. |
| O aviso de mudança aponta para o endereço errado | `VITE_MOVED_TO` no workflow do GitHub Pages diferente do endereço real da Vercel. |
| `/api/health` responde `{"ok":false,"database":"indisponível"}` | `DATABASE_URL` não definida na Vercel para aquele ambiente (Production ou Preview), ou o banco do Neon fora do ar. |
| **prepared statement "s0" already exists** | `MIGRATION_DATABASE_URL` apontando para o pooler. Use a conexão direta (o `migrate` já recusa a URL com `-pooler`). |
| **FATAL: remaining connection slots** | `DATABASE_URL` na conexão direta. Use a com pool. |
| **403 Invalid origin** | `BETTER_AUTH_URL` diferente do endereço real, ou lista de origens substituída em vez de somada. |
| **Error 400: redirect_uri_mismatch** | O endereço de retorno do Google não bate com o do deploy, ou é uma prévia (onde o Google fica desligado). |
| Ninguém consegue entrar depois de mudar uma variável | `BETTER_AUTH_SECRET` trocado ou diferente entre Production e Preview. |
| **Email não chega** | `SMTP_HOST` vazio, ou `SMTP_PASS` com a senha normal da conta em vez da senha de app. Veja também o spam. |
| "Minha conta" diz "Não deu certo agora" | Veja os logs da Function na Vercel (`[api]`); geralmente é variável faltando (`BETTER_AUTH_SECRET`, `DATABASE_URL`). |
| `/api/...` devolve a página do site em vez de JSON | O redirecionamento de `/api/(.*)` sumiu do `vercel.json`, ou ficou depois do redirecionamento para o `index.html`. |
| O deploy de produção ainda mostra o site antigo | A Vercel publica a `main`. As mudanças da `docker-local` só aparecem em produção depois do merge na `main`. |

### HTTPS e o celular

Pelo IP da rede (`http://192.168...:5173`), o navegador não considera a página segura e desliga o service worker, os avisos, a instalação, a cópia com senha e o PIN. O resto do app funciona. Para testar esses recursos no celular, use o endereço publicado em HTTPS.

## Estrutura

```text
public/
  sw.js                  service worker escrito à mão: cache para uso sem internet e avisos
  manifest.webmanifest   nome, cores e ícones do app instalado
  icons/
src/
  main.jsx               entrada: tema, letra, service worker, avisos
  App.jsx                menu lateral, PIN e banners
  components/
    BudgetModule.jsx     telas do dinheiro de casa
    BusinessModule.jsx   telas do negócio
    budget/              mês: primeira tela, contas a pagar, parcelas, divisão, lembretes, extrato
    forms/               formulários do negócio
    ui/                  componentes shadcn
    ...                  lançamento rápido, microfone, fiado, fechar o dia, lucro por produto,
                         cópia, PIN, avisos, instalação
  hooks/
    useBudgets.js        meses, tipos de gasto e gastos; mês novo automático
    useBusiness.js       períodos, vendas e gastos do negócio
    useCategories.js     tipos de gasto disponíveis
  utils/                 funções puras, uma por assunto
docs/
  requisitos.md          levantamento de requisitos e situação de cada um
  simulacoes/            as 10 simulações de usuários que deram origem aos requisitos
  acessibilidade/        teste de contraste
  DESIGN.md              sistema de design (tokens, regra dos 4,5, gráficos), no modelo do Formandos
```

Alguns arquivos de `src/utils` que valem conhecer:

| Arquivo | Para quê |
|---|---|
| `quickEntry.js` | entende "mercado 52,30" e "vendi 3 marmitas de 18 pra Joana fiado" |
| `installments.js` | parcelas: passar para o mês seguinte e saldo devedor |
| `autoMonth.js` | cria o mês novo com contas fixas e parcelas |
| `split.js` | acerto do mês entre duas pessoas |
| `alerts.js` | monta os avisos e grava no IndexedDB para o service worker |
| `closeDay.js`, `products.js`, `receivables.js` | regras do negócio |
| `backup.js`, `backupCrypto.js`, `importMerge.js` | cópia, senha e junção de cópias |
| `pin.js` | PIN (só o hash PBKDF2 fica salvo) e "Sair rápido" |
| `pwa.js` | registro do service worker e convite de instalação |
| `id.js` | IDs que funcionam mesmo sem HTTPS |

## Dados guardados no navegador

| Chave (`localStorage`) | Conteúdo |
|---|---|
| `budgets` | meses, com tipos de gasto, gastos, parcelas, divisão e quem pagou |
| `categories` | tipos de gasto disponíveis |
| `businessPeriods` | períodos do negócio, com vendas (fiado, produto, custo) e gastos |
| `pinLock` | sal e hash do PIN (nunca o PIN) |
| `theme`, `fontSize`, `activeModule` | preferências de tela |
| `lastBackupAt`, `autoMonthDone`, `alertsEnabled` e avisos dispensados | controle interno |
| `syncState`, `dataOwner`, `authSessionCache` | cópia automática (versão e impressão digital), conta dona dos lançamentos e última sessão confirmada |

O IndexedDB `budget-app-alerts` guarda a lista de avisos e quais já foram mostrados. Nada disso sai do aparelho, a não ser no arquivo de cópia que a própria pessoa salva.

## Segurança e LGPD

No modelo do Formandos, o sistema de gestão de segurança fica em `docs/auditoria-direitos/`:

| Documento | O que tem |
|---|---|
| `legislacao.md` | LGPD (direitos do art. 18 e onde cada um é atendido), Marco Civil, crimes cibernéticos, direitos autorais e consumidor |
| `PSI.md` | Política de Segurança da Informação: princípios, papéis, normas N.01 a N.04, exceções formais |
| `SoA.md` | Declaração de Aplicabilidade dos 93 controles da ISO/IEC 27002:2022 |
| `riscos.md` | Matriz de riscos (probabilidade × impacto) |
| `auditoria.md` | Plano de auditoria interna, trilha `auditoria` no banco e registro de achados |

O que já está no código:
- **Páginas públicas:** `/privacidade`, `/termos` e `/quem-responde`.
- **Aceite no cadastro:** aceite obrigatório com data e hora (`consentAt`) e declaração de 18 anos ou mais.
- **Responsável pelos dados:** canal do DPO em "Minha conta", "Sobre" e nas páginas legais (`src/utils/company.js`).
- **Direitos do titular:** baixar tudo e apagar a conta.
- **Trilha de auditoria:** a tabela `auditoria` registra códigos e exclusão de conta, por 5 anos, sem nome nem e-mail.
- **Proteção técnica:** cabeçalhos de segurança, Zod e SQL parametrizado.
- **Dependências:** `npm audit --omit=dev` sem alertas.

Pendências: a cidade do responsável (RNF-10), uma revisão jurídica dos textos e uma revisão de segurança externa (RNF-11).

## Testes

```bash
npm test             # roda todos uma vez (Vitest)
npm run test:watch   # roda de novo a cada mudança
```

São 129 testes em 19 arquivos, ao lado de cada função em `src/utils` e `server` (`*.test.js`). Eles cobrem:
- a frase longa do lançamento rápido;
- parcelas e mês automático;
- o acerto entre duas pessoas;
- avisos;
- fechar o dia, lucro por produto, fiado e relatório do ano;
- resumo da semana;
- cópia com senha, junção de cópias, PIN e IDs sem HTTPS;
- extrato do banco e agenda (.ics);
- datas e valores;
- entrega de arquivos (compartilhar ou baixar);
- a API: login exigido, validação com Zod, conflito entre aparelhos (409), ETag e isolamento entre pessoas;
- o login: endereço da prévia, origens confiáveis somadas, Google só em produção, mensagens em português e e-mails com o aviso antigolpe.

Os 5 testes da API com banco só rodam com um Postgres de teste:

```bash
TEST_DATABASE_URL=postgres://budget:budget@localhost:5435/budget npm test   # usa o banco do Docker
```

O `src/test/setup.js` cria um `localStorage` em memória, zerado a cada teste. Na publicação (GitHub Actions), o `npm test` roda antes do build: se um teste falhar, o site não é atualizado.

Os testes não abrem o navegador. As telas foram conferidas à mão no Chrome.

## Observações

- `src/index.js` existe, mas não é usado (padrão antigo do CRA).
- O `npm run lint` acusa 5 erros antigos (4 em `src` e o `__dirname` em `vite.config.js`), em arquivos que não foram mexidos nas últimas fases.
