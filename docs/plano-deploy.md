# Plano de deploy: Vite + Vercel + Neon [proposta]

2026-11-28 · cobre as fases D e E de `docs/requisitos.md` (conta opcional, cópia automática, mesmo conteúdo em vários aparelhos) · etapa 0 feita; o resto ainda não foi implementado · decisões no mesmo modelo do projeto [Formandos](https://github.com/luandersonarlindo/Formandos/blob/main/README.md)

## Decisões já tomadas

- **Frontend continua em Vite.** Nada de Next.js: o app segue funcionando sem internet (service worker) e com os dados no aparelho.
- **Backend em Functions da Vercel**, no mesmo domínio do site (sem CORS e com cookie de sessão `httpOnly`).
- **Banco: PostgreSQL no Neon**, acessado com o driver `pg` e só com SQL parametrizado.
- **Login: Better Auth**, com Google e e-mail com senha (confirmação pelo link enviado), como no Formandos. Usuários e sessões ficam no mesmo Postgres.
- **E-mail: Nodemailer** por SMTP.
- **Validação: Zod** nas rotas da API e no arquivo de cópia.
- **Testes: Vitest.**
- **Anime.js** fica como extra no fim, respeitando "menos movimento".

## Como fica

```text
celular / computador                         Vercel (mesmo domínio)                Neon
┌─────────────────────────────┐   HTTPS   ┌──────────────────────────────┐   pg   ┌───────────────┐
│ app Vite (PWA)              │ ────────► │ /api/auth/*  Better Auth     │ ─────► │ user, session │
│ dados no localStorage       │           │ /api/vault   cofre           │        │ account, ...  │
│ criptografa antes de enviar │ ◄──────── │ /api/account exportar/apagar │        │ vault         │
└─────────────────────────────┘           └──────────────────────────────┘        │ key_wrap      │
                                                                                   └───────────────┘
```

**Regra principal (RNF-09 e RNF-11):** sem conta, nada muda e nada sai do aparelho. Com conta, os dados são criptografados **no aparelho** antes de subir. O servidor guarda um pacote fechado por pessoa e não consegue ler gasto, venda nem nome de cliente.

## Estrutura de pastas

```text
api/index.js             uma Function só; o vercel.json reescreve /api/* para ela, que entrega ao app Hono
server/
  app.js                 rotas: /api/auth/*, /api/vault, /api/account
  auth.js                configuração do Better Auth (Pool do pg, Google, e-mail com senha, origens confiáveis)
  db.js                  Pool do pg (URL "pooled" do Neon) e consultas parametrizadas
  mail.js                Nodemailer: código, confirmação, boas-vindas
  schemas.js             esquemas Zod das rotas
  schema.sql             tabelas do cofre, idempotente (as do Better Auth vêm do CLI dele)
  migrate.mjs            aplica o schema.sql no prebuild, pela conexão direta
  dev.js                 servidor local (@hono/node-server) para o Docker
src/
  utils/sync.js          subir e baixar o cofre, resolver conflito
  utils/vaultCrypto.js   chave dos dados, embrulhos da chave (reaproveita backupCrypto.js)
  components/account/    Criar conta, Entrar, Minha conta, Recuperar acesso
tests/                   Vitest: utils, schemas e rotas (com Postgres de teste no Docker)
```

**Hono** é um roteador pequeno que roda igual na Vercel e no Node local. Assim, o mesmo código serve em produção e no Docker. Se preferir, dá para usar uma Function por arquivo em `api/`, sem o Hono.

## Banco de dados

O CLI do Better Auth cria as tabelas dele: `user`, `session`, `account` e `verification`. As do app são duas:

```sql
-- Um cofre por pessoa: o conteúdo todo criptografado, com versão para detectar conflito.
CREATE TABLE vault (
  user_id     text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  version     integer     NOT NULL DEFAULT 1,
  iv          text        NOT NULL,   -- base64
  ciphertext  text        NOT NULL,   -- base64, AES-GCM
  size_bytes  integer     NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- A chave dos dados, "embrulhada" de vários jeitos (aparelho, recuperação, pessoa de confiança).
CREATE TABLE key_wrap (
  id          text PRIMARY KEY,
  user_id     text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  kind        text NOT NULL CHECK (kind IN ('device', 'recovery', 'trusted')),
  label       text NOT NULL,          -- "Celular da Maria", "Código de recuperação"
  salt        text,                   -- para os embrulhos tirados de um código ou senha
  wrapped_key text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz
);
CREATE INDEX key_wrap_user ON key_wrap(user_id);
```

Toda consulta usa parâmetros (`$1`, `$2`), nunca texto montado:

```js
await pool.query(
  'UPDATE vault SET version = version + 1, iv = $1, ciphertext = $2, size_bytes = $3, updated_at = now() WHERE user_id = $4 AND version = $5 RETURNING version',
  [iv, ciphertext, size, userId, expectedVersion]
)
```

## Criptografia e recuperação (D1)

1. Ao criar a conta, o aparelho sorteia uma **chave dos dados** (AES-GCM, 256 bits). Ela nunca vai aberta ao servidor.
2. A chave é guardada no servidor só embrulhada:
   - **por aparelho:** uma chave que fica no próprio aparelho (IndexedDB, não exportável);
   - **por código de recuperação:** gerado na criação da conta, para salvar no próprio Drive, imprimir ou mandar para si no WhatsApp;
   - **por pessoa de confiança** (depois da primeira versão, decisão 1): o filho ou a filha guarda um código (RF-43).
3. **Aparelho novo:** entra com Google ou com e-mail e senha, e destrava de um destes jeitos: pelo QR code mostrado num aparelho que já está conectado ou pelo código de recuperação.
4. A cifra é a mesma da cópia com senha que já existe (`src/utils/backupCrypto.js`: AES-GCM com chave tirada por PBKDF2).

**Por que o login não destrava os dados:** quem entra com Google não tem senha, e a senha do e-mail passa pelo servidor no login. Tirar a chave de qualquer um dos dois deixaria o servidor perto de abrir os dados. Separar "entrar" de "destravar" é o que mantém o servidor sem acesso aos dados.

## Sincronização

- O app continua lendo e gravando no `localStorage`, como hoje. O cofre é uma **cópia automática**.
- **Subir:** alguns segundos depois de cada mudança (e ao sair do site), o app monta a cópia (`buildBackup()`), criptografa e envia `PUT /api/vault` com a versão que conhece.
- **Conflito:** se outro aparelho subiu antes, o servidor responde `409` com a versão atual. O app baixa, decifra e junta lançamento por lançamento com o `mergeBackupData()` que já existe (RF-34). Depois sobe de novo. Ninguém perde lançamento.
- **Baixar:** ao abrir o site e ao voltar para ele, o app pede `GET /api/vault` com `If-None-Match`. Se nada mudou, não baixa nada.
- **Sem internet:** fica pendente e sobe quando o sinal voltar.
- **Limite:** cofre de até 2 MB por pessoa (uma família usa poucos KB por mês).

## Rotas da API

| Rota | Faz | Valida (Zod) |
|---|---|---|
| `/api/auth/*` | Better Auth: Google, e-mail com senha, confirmar e-mail, esqueci a senha, sair | o próprio Better Auth |
| `GET /api/vault` | devolve `{ version, iv, ciphertext }` ou `204` (ainda sem cópia; um 404 é erro de rota) | sessão |
| `PUT /api/vault` | grava se `version` bater; senão `409` com a atual | `version` inteiro, `iv` e `ciphertext` em base64, tamanho máximo |
| `GET /api/keys` / `POST /api/keys` / `DELETE /api/keys/:id` | embrulhos da chave (aparelhos, recuperação) | `kind`, `label`, `wrapped_key` |
| `GET /api/account/export` | baixa tudo o que o servidor tem da pessoa (RF-41) | sessão |
| `DELETE /api/account` | apaga conta, sessões, cofre e chaves, na hora (RF-41) | sessão e confirmação |

Em toda rota: sessão obrigatória, limite de pedidos por pessoa (o Better Auth já limita o login) e resposta de erro sem detalhe interno.

## Login e e-mails

Mesmo modelo do Formandos:

- **Google:** ID do cliente OAuth ("Aplicativo da Web"), só com os escopos básicos (`openid`, `email`, `profile`). URI de retorno cadastrada exatamente como `https://<domínio>/api/auth/callback/google`. Sem as credenciais, o botão do Google some e o e-mail com senha continua valendo.
- **E-mail com senha:** a conta só vale depois de clicar no link de confirmação. O mesmo envio serve para "Esqueci a senha", e é por ele que quem entrou com Google cria uma senha na mesma conta. Um Google já verificado não se junta a uma conta local não verificada.
- **Google desligado fora de produção** (`VERCEL_ENV !== "production"`): cada preview da Vercel tem um endereço diferente, o Google não aceita `*.vercel.app` e daria `redirect_uri_mismatch`. No preview vale só o e-mail com senha.
- **Origens confiáveis somadas, nunca substituídas:** a origem do `BETTER_AUTH_URL`, mais `*.vercel.app` só fora de produção, mais `LAN_ORIGIN` e `http://localhost:5173` no desenvolvimento. Substituir a lista é o que derruba o login com "403 Invalid origin".
- **E-mails com Nodemailer por SMTP no Gmail**, com uma *senha de app* (verificação em duas etapas ligada; nunca a senha normal da conta). Os textos são confirmação de conta, definir senha e boas-vindas, em português simples, e todos terminam com "O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp" (RNF-12). Sem `SMTP_HOST`, o e-mail não sai e o texto com o link aparece só no terminal do servidor, o que serve para o desenvolvimento.
- **Cadastro:** aceite obrigatório dos Termos e da Privacidade, com data e hora gravadas (`consentimento_em`). E-mail descartável e erro de digitação são barrados no aparelho e no servidor.
- **Diferença em relação ao RF-40:** as simulações pediam "código por e-mail" porque o público esquece senha. O modelo do Formandos usa senha mais "Esqueci a senha". O código por e-mail (plugin do Better Auth) fica como melhoria, se os testes com pessoas reais mostrarem o mesmo problema.

## Variáveis de ambiente (Vercel e `.env.local`, nunca no git)

| Nome | Valor |
|---|---|
| `DATABASE_URL` | URL **com pool** do Neon (host com `-pooler`), usada pelo app em execução |
| `MIGRATION_DATABASE_URL` | URL **direta** do Neon (sem `-pooler`), só para criar e alterar tabelas: o pooler roda em modo transação e não aceita DDL |
| `BETTER_AUTH_SECRET` | `openssl rand -base64 32`, o mesmo em todos os ambientes (trocar invalida todas as sessões) |
| `BETTER_AUTH_URL` | `https://budget-app-vite-chi.vercel.app` (sem barra no final) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | do Google Cloud Console |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `EMAIL_FROM` | `smtp.gmail.com`, `587`, o Gmail que envia, a senha de app, `Budget App <...>` |
| `LAN_ORIGIN` | só no desenvolvimento (acesso pelo IP da rede); **não** vai para a Vercel |

**A migração roda sozinha na compilação**, como no Formandos: o `prebuild` aplica as tabelas do Better Auth (pelo CLI dele) e o `server/schema.sql`, tudo idempotente (`create ... if not exists`), usando a `MIGRATION_DATABASE_URL`. O script recusa a URL do pooler, para não deixar o banco pela metade.

## Ambiente local (Docker)

O `docker-compose.yml` ganha dois serviços: `db` (Postgres 16, só em `127.0.0.1`) e `api` (`server/dev.js`). O Vite repassa `/api` para a `api` (`server.proxy`). Para testar o login local sem enviar e-mail de verdade, entra uma caixa de e-mail de teste (Mailpit ou MailHog), parecida com a que já roda em outro projeto seu no Docker.

## Etapas

| # | Etapa | Entrega | Depende de |
|---|---|---|---|
| 0 | **Vitest** ✅ | feito em 2026-11-28: 88 testes em 11 arquivos de `src/utils`, `npm test`, e o teste roda antes do build na publicação | nada |
| 1 | **Site na Vercel** ✅ (código) | feito em 2026-11-28: `base` vem de `BASE_PATH` (padrão `/`, GitHub Pages usa `/budget-app-vite/`), `vercel.json` com framework, cabeçalhos de segurança (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS, COOP) e cache do service worker, conferidos num servidor local. Falta: criar o projeto na Vercel e o merge na `main` | etapa 0 |
| 2 | **Migração de endereço** ✅ (código) | feito em 2026-11-28. No site antigo, o build do GitHub Pages define `VITE_MOVED_TO` e aparece um aviso fixo, "O Budget App mudou de endereço", com "Salvar cópia agora", o link novo e os três passos; os convites de instalar somem. No site novo, quem chega sem dados vê "Já usava o Budget App em luandersonarlindo.github.io/budget-app-vite?" com "Restaurar cópia". Passa a valer quando a `main` for publicada | etapa 1 |
| 3 | **API e banco** ✅ (código) | feito em 2026-11-28: Hono numa Function (`api/index.js`), `pg`, `server/schema.sql` (vault, key_wrap), `server/migrate.mjs` no `prebuild` (conexão direta, recusa o pooler), Zod no `PUT /api/vault`, Docker com Postgres 16 e API. Conferido na prévia da Vercel: `/api/health`, 401, 404 e o site em `/`. Falta: criar o banco no Neon e as variáveis na Vercel | etapa 1 |
| 4 | **Login** ✅ (código) | feito em 2026-11-28: Better Auth 1.7 com e-mail e senha (confirmação obrigatória, "Esqueci a senha"), Google só em produção, aceite dos Termos com `consentAt`, limite de tentativas no banco, origens somadas, endereço da prévia nos e-mails; Nodemailer com o aviso antigolpe; "Minha conta" no app; `/api` fora do cache do service worker. Testado no Docker com Mailpit (cadastro, confirmação, entrar, senha errada, nova senha, cofre com sessão). Falta: variáveis na Vercel, Google Cloud e senha de app do Gmail | etapa 3 |
| 5 | **Cofre** ✅ (código) | feito em 2026-11-28: chave AES-GCM no aparelho (IndexedDB), código de recuperação de 32 caracteres e código temporário de outro aparelho (15 min, uso único) embrulhando a chave com PBKDF2; `GET/POST/DELETE /api/keys`; sincronização a cada 20 s com regra para os apagados não voltarem (envia, substitui ou junta); dados marcados com a conta dona. Testado com três "aparelhos" no Docker: o cofre não mostra nenhum texto, o código destrava, o apagado se propaga e o código temporário só vale uma vez. O QR code ficou para depois (o código é digitado) | etapa 4 |
| 6 | **Minha conta** ✅ (código) | feito em 2026-11-28: aparelhos conectados (sessões do Better Auth, desconectar), baixar tudo e apagar a conta (RF-41, aviso já na tela de criar conta), sair e apagar os lançamentos do aparelho, e proteção do celular compartilhado (dono dos lançamentos). Testado no Docker com duas contas | etapa 5 |
| 7 | **Antes de abrir ao público** ✅ (documentos e código) | feito em 2026-11-28: `/privacidade` e `/termos`, aceite com 18 anos ou mais, DPO em "Minha conta" e "Sobre", tabela `auditoria`, `docs/auditoria-direitos/` (legislação, PSI, SoA dos 93 controles, riscos e auditoria), `npm audit` sem alertas de produção. Backup próprio do banco feito em 2026-11-28 (`scripts/backup.sh`, restauração testada). Cidade do responsável e senha do banco renovada em 2026-11-28. Ciclo 1 da auditoria interna em 2026-11-28 (`docs/auditoria-direitos/relatorios/`). A revisão jurídica e a de segurança por outra pessoa seguem a regra do Formandos (só para certificação, disputa ou incidente, cobrança ou compartilhamento). Backup diário do Neon ligado e testado em 2026-11-29 | etapas 4 a 6 |
| 8 | **Extra: Anime.js** ✅ | feito em 2026-11-28, junto com a vitrine (`/`) e a tela `/entrar` no modelo do Formandos: entrada do topo em sequência, revelação ao rolar, cascata dos cartões, barras e linha. Respeita "menos movimento" (nem baixa a biblioteca) e fica fora do app do dia a dia (arquivos separados, cerca de 23 KB) | qualquer momento |

Compartilhar com a família ou com o sócio (RF-44 a RF-48) vem **depois** da etapa 7. Exige cofres compartilhados e a parte "só minha" primeiro (D3), e merece um plano próprio.

## Riscos e cuidados

- **Os dados não mudam de endereço sozinhos.** O `localStorage` é preso ao domínio. Quem usa o site em `luandersonarlindo.github.io` não verá nada no domínio novo até salvar uma cópia lá e restaurar aqui (etapa 2).
- **Planos grátis:** o banco do Neon dorme sem uso e demora um pouco a acordar (a primeira sincronização do dia fica mais lenta). O plano Hobby da Vercel é para uso pessoal e não comercial. Conferir os limites atuais antes de lançar.
- **Esqueceu tudo:** sem aparelho conectado, sem código de recuperação e sem pessoa de confiança, os dados do cofre não voltam. A tela precisa dizer isso com clareza antes de criar a conta.
- **Instalar dependências:** `better-auth`, `pg`, `hono`, `@hono/node-server`, `zod` e `nodemailer` entram no `package.json` a partir da etapa 3 (o `vitest` já entrou na etapa 0).

## Decisões (2026-11-28, no modelo do Formandos)

| # | Decisão | Escolha |
|---|---|---|
| 1 | Recuperação dos dados criptografados | Primeira versão: **aparelho já conectado (QR) e código de recuperação**. A pessoa de confiança (RF-43) fica para depois. |
| 2 | Domínio | Endereço grátis da Vercel: **`budget-app-vite-chi.vercel.app`** (o `budget-app-vite.vercel.app` estava ocupado; projeto criado em 2026-11-28), como `formandos.vercel.app`. |
| 3 | E-mails | **Gmail por SMTP com senha de app**, pelo Nodemailer. |
| 4 | Responsável LGPD (RNF-10) | **Luanderson Arlindo de Oliveira** (direção e DPO). Canal do titular: o e-mail de contato que já está na página Sobre, divulgado em `/privacidade`, `/termos` e em "Minha conta". **A confirmar:** a cidade, que o RNF-10 pede e o Formandos não publica, e se o canal é mesmo esse e-mail. |
| 5 | Segurança (RNF-11) | Como no Formandos: **SGSI documentado** em `docs/auditoria-direitos/` (PSI, declaração de aplicabilidade, matriz de riscos, auditoria) e código aberto no GitHub. |

**Atenção na decisão 5:** o RNF-11 pedia uma revisão **externa** publicada antes do lançamento, porque 8 das 16 personas da simulação 10 condicionaram a adesão a ela. A documentação própria não substitui uma revisão feita por outra pessoa. Vale abrir com um grupo pequeno e pedir uma revisão externa antes de divulgar para muita gente.

Outras práticas do Formandos que entram no plano:

- **Diagnóstico rápido no README:** `403 Invalid origin`, `redirect_uri_mismatch`, `prepared statement "s0" already exists` (migração no pooler), `remaining connection slots` (app na conexão direta), coluna que não existe (migração não rodou), e-mail que não chega.
- **Testes:** `npm test` (Vitest) para as funções puras e um roteiro de fluxos no navegador antes de cada publicação.
- **Limite de tentativas** nas rotas sensíveis e mensagens de erro sem detalhe interno.
