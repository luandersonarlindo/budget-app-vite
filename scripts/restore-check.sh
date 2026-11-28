#!/bin/sh
# Teste de restauração (risco R-04, auditoria A-08): restaura uma cópia de scripts/backup.sh num Postgres
# DESCARTÁVEL e compara a contagem de linhas de cada tabela com o banco de origem. Não toca no banco de verdade.
#
# Uso: scripts/restore-check.sh db/backups/budget-app-AAAA-MM-DD.dump [URL do banco de origem]
#
# O Neon grava em cada coluna uma opção própria (pg_attver) que o PostgreSQL comum não conhece; ela vai no
# mesmo comando que cria a tabela e derrubaria a tabela inteira. Por isso a cópia é restaurada como SQL,
# sem essas linhas. Para voltar um banco de verdade, use o mesmo filtro (e faça antes uma cópia do estado atual).
set -eu

ARQUIVO="${1:?informe o arquivo .dump}"
ORIGEM="${2:-}"
NOME="budget-restauro-$$"
TABELAS='user session account verification "rateLimit" vault key_wrap auditoria'

contar() { # $1 = comando psql (sem a consulta)
    for t in $TABELAS; do printf '%s=%s ' "$(echo "$t" | tr -d '"')" "$($1 -tAc "select count(*) from public.$( [ "$t" = user ] && echo '"user"' || echo "$t")")"; done
}

docker run -d --rm --name "$NOME" -e POSTGRES_HOST_AUTH_METHOD=trust -e POSTGRES_DB=restauro \
    -v "$(cd "$(dirname "$ARQUIVO")" && pwd):/backups:ro" postgres:18-alpine >/dev/null
trap 'docker stop "$NOME" >/dev/null 2>&1 || true' EXIT
until docker exec "$NOME" pg_isready -U postgres -d restauro -q 2>/dev/null; do sleep 1; done
sleep 1

inicio=$(date +%s)
docker exec "$NOME" sh -c "pg_restore --no-owner --no-privileges -f - /backups/$(basename "$ARQUIVO") \
    | sed -e '/pg_attver/d' -e '/^CREATE SCHEMA public;/d' \
    | psql -v ON_ERROR_STOP=1 -q -U postgres -d restauro >/dev/null"
fim=$(date +%s)

echo "restaurado em $((fim - inicio)) s: $(contar "docker exec $NOME psql -U postgres -d restauro")"
if [ -n "$ORIGEM" ]; then
    echo "origem:            $(contar "docker run --rm postgres:18-alpine psql $ORIGEM")"
fi
