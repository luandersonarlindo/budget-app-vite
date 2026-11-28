#!/bin/sh
# Cópia de segurança do banco (risco R-04 em docs/auditoria-direitos/riscos.md), no modelo do Formandos:
# um pg_dump por dia em db/backups/ e apaga as cópias com mais de 30 dias. Uma conta apagada no site
# some das cópias nesse prazo, como diz a Política de Privacidade.
#
# Uso: DATABASE_URL=postgres://... scripts/backup.sh [pasta]
# No Docker, o serviço `backup` do docker-compose.yml roda isto uma vez por dia.
# Para copiar o banco de produção (Neon), defina BACKUP_DATABASE_URL no .env com a conexão DIRETA
# (sem -pooler); sem ela, copia o banco local do Docker.
# As cópias têm e-mails e a cópia CRIPTOGRAFADA dos lançamentos: a pasta fica fora do git (.gitignore).
#
# Testar a restauração, num banco descartável, sem tocar no banco de verdade (feito em 2026-11-28):
#   scripts/restore-check.sh db/backups/<arquivo>.dump [URL do banco de origem]
# O script explica por que a cópia do Neon é restaurada como SQL (opção pg_attver).
set -eu

PASTA="${1:-db/backups}"
DIAS_GUARDA=30
: "${DATABASE_URL:?defina DATABASE_URL}"

mkdir -p "$PASTA"
# A origem vai no nome, para a cópia do banco local não sobrescrever a do Neon no mesmo dia.
case "$DATABASE_URL" in *neon.tech*) ORIGEM=neon ;; *) ORIGEM=local ;; esac
arquivo="$PASTA/budget-app-$ORIGEM-$(date -u +%Y-%m-%d).dump"
# Só o esquema do app (public): o Neon tem esquemas próprios (ex.: neon_auth) que não restauram fora dele.
pg_dump --format=custom --no-owner --no-privileges --schema="${BACKUP_SCHEMA:-public}" --file="$arquivo.parcial" "$DATABASE_URL"
mv "$arquivo.parcial" "$arquivo"
echo "cópia: $arquivo ($(du -h "$arquivo" | cut -f1))"

# Todas as cópias seguem o prazo. Só arquivos .dump direto na pasta.
find "$PASTA" -maxdepth 1 -type f -name '*.dump' -mtime +"$DIAS_GUARDA" -print -exec rm -f -- {} \;
