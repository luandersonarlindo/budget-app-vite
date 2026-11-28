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
