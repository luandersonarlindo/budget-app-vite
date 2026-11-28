# Plano de deploy: Vite + Vercel + Neon [proposta]

2026-11-28 · cobre as fases D e E de `docs/requisitos.md` (conta opcional, cópia automática, mesmo conteúdo em vários aparelhos) · ainda não implementado

## Decisões já tomadas

- **Frontend continua em Vite.** Nada de Next.js: o app segue funcionando sem internet (service worker) e com os dados no aparelho.
- **Backend em Functions da Vercel**, no mesmo domínio do site (sem CORS e com cookie de sessão `httpOnly`).
- **Banco: PostgreSQL no Neon**, acessado com o driver `pg` e só com SQL parametrizado.
- **Login: Better Auth**, com Google, código por e-mail e senha como opção. Usuários e sessões ficam no mesmo Postgres.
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
api/[...route].js        uma Function só, que entrega tudo ao app Hono
server/
  app.js                 rotas: /api/auth/*, /api/vault, /api/account
  auth.js                configuração do Better Auth (Pool do pg, Google, código por e-mail)
  db.js                  Pool do pg (URL "pooled" do Neon) e consultas parametrizadas
  mail.js                Nodemailer: código, confirmação, boas-vindas
  schemas.js             esquemas Zod das rotas
  migrations/            SQL das tabelas do cofre (as do Better Auth vêm do CLI dele)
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
   - **por pessoa de confiança** (a decidir, ver abaixo): o filho ou a filha guarda um código (RF-43).
3. **Aparelho novo:** entra com Google ou com o código do e-mail, e destrava de um destes jeitos: pelo QR code mostrado num aparelho que já está conectado, pelo código de recuperação ou pela pessoa de confiança.
4. A cifra é a mesma da cópia com senha que já existe (`src/utils/backupCrypto.js`: AES-GCM com chave tirada por PBKDF2).

**Por que o login não destrava os dados:** com Google ou código por e-mail não existe uma senha de onde tirar a chave. Separar "entrar" de "destravar" é o que mantém o servidor sem acesso aos dados.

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
| `/api/auth/*` | Better Auth: Google, código por e-mail, senha opcional, sair | o próprio Better Auth |
| `GET /api/vault` | devolve `{ version, iv, ciphertext }` ou `404` | sessão |
| `PUT /api/vault` | grava se `version` bater; senão `409` com a atual | `version` inteiro, `iv` e `ciphertext` em base64, tamanho máximo |
| `GET /api/keys` / `POST /api/keys` / `DELETE /api/keys/:id` | embrulhos da chave (aparelhos, recuperação) | `kind`, `label`, `wrapped_key` |
| `GET /api/account/export` | baixa tudo o que o servidor tem da pessoa (RF-41) | sessão |
| `DELETE /api/account` | apaga conta, sessões, cofre e chaves, na hora (RF-41) | sessão e confirmação |

Em toda rota: sessão obrigatória, limite de pedidos por pessoa (o Better Auth já limita o login) e resposta de erro sem detalhe interno.

## Login e e-mails

- **Google:** projeto no Google Cloud com tela de consentimento e as URLs de retorno da Vercel.
- **Código por e-mail** (plugin de código do Better Auth), que é o caminho principal do RF-40. **Senha** fica como opção para quem prefere.
- **Nodemailer por SMTP:** código de entrada, confirmação de conta, definir senha e boas-vindas, todos em português simples. Todo e-mail termina com: "O Budget App nunca pede este código por telefone ou WhatsApp" (RNF-12).
- Provedor SMTP com plano grátis e boa entrega (Brevo, Resend por SMTP ou outro), com domínio próprio verificado (SPF e DKIM), para não cair no spam.

## Variáveis de ambiente (Vercel e `.env` local, nunca no git)

```text
DATABASE_URL           URL "pooled" do Neon (host com -pooler)
BETTER_AUTH_SECRET     segredo longo e aleatório
BETTER_AUTH_URL        https://<domínio>
GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS / MAIL_FROM
```

## Ambiente local (Docker)

O `docker-compose.yml` ganha dois serviços: `db` (Postgres 16, só em `127.0.0.1`) e `api` (`server/dev.js`). O Vite repassa `/api` para a `api` (`server.proxy`). Para testar o login local sem enviar e-mail de verdade, entra uma caixa de e-mail de teste (Mailpit ou MailHog), parecida com a que já roda em outro projeto seu no Docker.

## Etapas

| # | Etapa | Entrega | Depende de |
|---|---|---|---|
| 0 | **Vitest** | testes de `src/utils` (parcelas, acerto, DAS, frase longa, avisos, cópia com senha, junção de cópias) e `npm test` | nada |
| 1 | **Site na Vercel** | `base` de `/budget-app-vite/` para `/`, domínio, cabeçalhos de segurança (CSP) no `vercel.json`, HTTPS | etapa 0 |
| 2 | **Migração de endereço** | aviso no site antigo (GitHub Pages): "salve uma cópia e restaure no endereço novo" | etapa 1 |
| 3 | **API e banco** | Neon criado, Hono, `pg`, tabelas, Docker local | etapa 1 |
| 4 | **Login** | Better Auth (Google, código, senha opcional) e e-mails pelo Nodemailer | etapa 3 |
| 5 | **Cofre** | chave dos dados, embrulhos, código de recuperação, QR para aparelho novo, sincronização com junção | etapa 4 |
| 6 | **Minha conta** | subir o que já está no aparelho ao criar (RF-42), exportar e apagar (RF-41), lista de aparelhos | etapa 5 |
| 7 | **Antes de abrir ao público** | responsável LGPD, política de privacidade e termos curtos (RNF-10), revisão de segurança externa publicada (RNF-11), código do servidor aberto | etapas 4 a 6 |
| 8 | **Extra: Anime.js** | só onde ajuda (ex.: número do saldo contando), desligado com "menos movimento" e sem pesar no download (RNF-08) | qualquer momento |

Compartilhar com a família ou com o sócio (RF-44 a RF-48) vem **depois** da etapa 7. Exige cofres compartilhados e a parte "só minha" primeiro (D3), e merece um plano próprio.

## Riscos e cuidados

- **Os dados não mudam de endereço sozinhos.** O `localStorage` é preso ao domínio. Quem usa o site em `luandersonarlindo.github.io` não verá nada no domínio novo até salvar uma cópia lá e restaurar aqui (etapa 2).
- **Planos grátis:** o banco do Neon dorme sem uso e demora um pouco a acordar (a primeira sincronização do dia fica mais lenta). O plano Hobby da Vercel é para uso pessoal e não comercial. Conferir os limites atuais antes de lançar.
- **Esqueceu tudo:** sem aparelho conectado, sem código de recuperação e sem pessoa de confiança, os dados do cofre não voltam. A tela precisa dizer isso com clareza antes de criar a conta.
- **Instalar dependências:** `better-auth`, `pg`, `hono`, `@hono/node-server`, `zod`, `nodemailer` e `vitest` entram no `package.json`. Nesta sessão o `npm install` precisou de liberação manual.

## Decisões em aberto (do responsável)

1. **Recuperação:** além do aparelho e do código de recuperação, entra a pessoa de confiança já na primeira versão (D1, RF-43)?
2. **Domínio:** usar o endereço grátis da Vercel (`*.vercel.app`) ou comprar um `.com.br`? Domínio próprio ajuda na entrega dos e-mails e na confiança.
3. **Provedor SMTP:** qual serviço envia os e-mails.
4. **Responsável LGPD (RNF-10):** nome, cidade e e-mail que vão aparecer na política de privacidade.
5. **Revisão de segurança (RNF-11):** quem faz e onde a revisão será publicada.
