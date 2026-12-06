-- Tabelas do app (o Better Auth cria as dele: "user", session, account, verification).
-- Idempotente: pode rodar a cada build (server/migrate.mjs). Ver docs/plano-deploy.md.

-- Um cofre por pessoa: tudo criptografado no aparelho; o servidor não consegue ler.
CREATE TABLE IF NOT EXISTS vault (
  user_id     text PRIMARY KEY,
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  iv          text        NOT NULL,
  ciphertext  text        NOT NULL,
  size_bytes  integer     NOT NULL CHECK (size_bytes >= 0),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- A chave dos dados, embrulhada por aparelho, por código de recuperação ou por pessoa de confiança.
CREATE TABLE IF NOT EXISTS key_wrap (
  id           text PRIMARY KEY,
  user_id      text NOT NULL,
  kind         text NOT NULL CHECK (kind IN ('device', 'recovery', 'trusted')),
  label        text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 80),
  salt         text,
  wrapped_key  text NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz
);
CREATE INDEX IF NOT EXISTS key_wrap_user ON key_wrap (user_id);
-- Códigos temporários (ligar outro aparelho) vencem; o de recuperação não (expires_at nulo).
ALTER TABLE key_wrap ADD COLUMN IF NOT EXISTS expires_at timestamptz;

-- Quando a tabela de usuários do Better Auth existir (etapa 4), liga as tabelas a ela:
-- apagar a conta apaga o cofre e as chaves junto (RF-41).
DO $$
BEGIN
  IF to_regclass('public."user"') IS NOT NULL THEN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'vault_user_fk') THEN
      ALTER TABLE vault ADD CONSTRAINT vault_user_fk FOREIGN KEY (user_id) REFERENCES "user"(id) ON DELETE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'key_wrap_user_fk') THEN
      ALTER TABLE key_wrap ADD CONSTRAINT key_wrap_user_fk FOREIGN KEY (user_id) REFERENCES "user"(id) ON DELETE CASCADE;
    END IF;
  END IF;
END $$;

-- Trilha de auditoria (Marco Civil, arts. 13–15; docs/auditoria-direitos/auditoria.md).
-- Sem ligação com "user": o registro continua depois que a conta é apagada, só com o id (pseudônimo).
-- Retenção: 5 anos, com limpeza manual registrada.
CREATE TABLE IF NOT EXISTS auditoria (
  id         bigserial PRIMARY KEY,
  user_id    text,
  acao       text NOT NULL,
  detalhes   jsonb NOT NULL DEFAULT '{}'::jsonb,
  criado_em  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS auditoria_user ON auditoria (user_id, criado_em DESC);

-- Uso compartilhado (passo 8: RF-44 a RF-48). Um "espaço" é uma casa ou um negócio dividido.
-- Tudo o que é dos lançamentos chega trancado com a chave do espaço, que nasce no aparelho de quem cria
-- e só passa adiante embrulhada (pela chave da cópia de cada pessoa ou pelo código do convite).
-- O servidor sabe só quem participa e com que papel.
CREATE TABLE IF NOT EXISTS space (
  id          text PRIMARY KEY,
  kind        text NOT NULL CHECK (kind IN ('casa', 'negocio')),
  owner_id    text NOT NULL,
  public_key  text,            -- chave pública para o caixa mandar vendas trancadas (só no negócio)
  version     integer NOT NULL DEFAULT 0 CHECK (version >= 0),
  iv          text,
  ciphertext  text,
  size_bytes  integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS space_member (
  space_id     text NOT NULL REFERENCES space(id) ON DELETE CASCADE,
  user_id      text NOT NULL,
  role         text NOT NULL,
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 1 AND 80),
  wrapped_key  text,           -- chave do espaço embrulhada pela chave da cópia da pessoa (o caixa não tem)
  joined_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (space_id, user_id)
);
CREATE INDEX IF NOT EXISTS space_member_user ON space_member (user_id);

-- Convite: uso único, vence em 7 dias. O código nunca chega aqui: quem convida o diz por telefone ou pessoalmente.
CREATE TABLE IF NOT EXISTS space_invite (
  id           text PRIMARY KEY,
  space_id     text NOT NULL REFERENCES space(id) ON DELETE CASCADE,
  role         text NOT NULL,
  salt         text,
  wrapped_key  text,
  created_by   text NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL
);

-- Troca de chave (decisão D7, opção C, 2026-12-05): quando alguém sai ou é tirado, o espaço fica
-- marcado (rekey_needed) e o dono troca a chave na próxima sincronização. Cada participante tem um par
-- de chaves próprio (member_public_key); a chave nova chega trancada para ele em pending_key, e quem
-- saiu não a recebe. key_epoch conta as trocas e impede gravar dados com a chave velha.
ALTER TABLE space ADD COLUMN IF NOT EXISTS key_epoch integer NOT NULL DEFAULT 0;
ALTER TABLE space ADD COLUMN IF NOT EXISTS rekey_needed boolean NOT NULL DEFAULT false;
ALTER TABLE space_member ADD COLUMN IF NOT EXISTS member_public_key text;
ALTER TABLE space_member ADD COLUMN IF NOT EXISTS pending_key text;

-- Vale para qualquer saída: "Sair", "Tirar" e conta apagada (que tira a pessoa em cascata).
-- O caixa nunca teve a chave, então a saída dele não pede troca.
CREATE OR REPLACE FUNCTION space_member_left() RETURNS trigger AS $$
BEGIN
  IF OLD.role NOT IN ('dono', 'caixa') THEN
    UPDATE space SET rekey_needed = true WHERE id = OLD.space_id;
    DELETE FROM space_invite WHERE space_id = OLD.space_id;
  END IF;
  RETURN OLD;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS space_member_left ON space_member;
CREATE TRIGGER space_member_left AFTER DELETE ON space_member FOR EACH ROW EXECUTE FUNCTION space_member_left();

-- Papéis (RF-48 e RF-50): contador só lê o negócio. Recriado a cada migração para valer também em bancos antigos.
ALTER TABLE space_member DROP CONSTRAINT IF EXISTS space_member_role_check;
ALTER TABLE space_member ADD CONSTRAINT space_member_role_check CHECK (role IN ('dono', 'parceiro', 'socio', 'caixa', 'contador'));
ALTER TABLE space_invite DROP CONSTRAINT IF EXISTS space_invite_role_check;
ALTER TABLE space_invite ADD CONSTRAINT space_invite_role_check CHECK (role IN ('parceiro', 'socio', 'caixa', 'contador'));

-- Histórico (RF-46): só cresce. Não existe rota para mudar ou apagar; some só com o espaço.
CREATE TABLE IF NOT EXISTS space_log (
  id         bigserial PRIMARY KEY,
  space_id   text NOT NULL REFERENCES space(id) ON DELETE CASCADE,
  user_id    text NOT NULL,
  iv         text NOT NULL,
  ciphertext text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS space_log_space ON space_log (space_id, id DESC);

-- Vendas do caixa (RF-48), trancadas com a chave pública do espaço: o caixa não consegue ler nada do negócio.
CREATE TABLE IF NOT EXISTS space_inbox (
  id         bigserial PRIMARY KEY,
  space_id   text NOT NULL REFERENCES space(id) ON DELETE CASCADE,
  user_id    text NOT NULL,
  payload    text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

DO $$
BEGIN
  IF to_regclass('public."user"') IS NOT NULL THEN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'space_owner_fk') THEN
      ALTER TABLE space ADD CONSTRAINT space_owner_fk FOREIGN KEY (owner_id) REFERENCES "user"(id) ON DELETE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'space_member_user_fk') THEN
      ALTER TABLE space_member ADD CONSTRAINT space_member_user_fk FOREIGN KEY (user_id) REFERENCES "user"(id) ON DELETE CASCADE;
    END IF;
  END IF;
END $$;
