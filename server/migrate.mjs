// Cria ou atualiza as tabelas (server/schema.sql). Roda no prebuild da Vercel e à mão no desenvolvimento.
// Usa MIGRATION_DATABASE_URL: a conexão DIRETA do Neon (sem -pooler), porque o pooler roda em modo
// transação e não aceita DDL. Sem a variável, avisa e sai sem erro (build local ou prévia sem banco).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import { randomBytes } from 'node:crypto'
import { getMigrations } from 'better-auth/db/migration'
import { createAuth } from './auth.js'

const url = process.env.MIGRATION_DATABASE_URL
if (!url) {
    console.warn('[migrate] MIGRATION_DATABASE_URL vazia: tabelas não foram criadas nem atualizadas.')
    process.exit(0)
}
if (/-pooler\./.test(url)) {
    console.error('[migrate] MIGRATION_DATABASE_URL aponta para o pooler (-pooler). Use a conexão direta do Neon.')
    process.exit(1)
}

const dir = path.dirname(fileURLToPath(import.meta.url))
const sql = fs.readFileSync(path.join(dir, 'schema.sql'), 'utf8')
// 1) Tabelas do Better Auth ("user", session, account, verification, rateLimit), pelo próprio pacote.
const authPool = new pg.Pool({ connectionString: url, max: 1 })
try {
    const { runMigrations, toBeCreated, toBeAdded } = await getMigrations(createAuth({ pool: authPool, secret: process.env.BETTER_AUTH_SECRET || randomBytes(32).toString('base64') }).options)
    await runMigrations()
    const changes = [...toBeCreated, ...toBeAdded].map((item) => item.table)
    console.log(`[migrate] Better Auth: ${changes.length ? `criado ou alterado: ${[...new Set(changes)].join(', ')}` : 'em dia'}.`)
} catch (error) {
    console.error('[migrate] Better Auth falhou:', error.message)
    await authPool.end()
    process.exit(1)
}
await authPool.end()

// 2) Tabelas do app (server/schema.sql), numa transação.
const client = new pg.Client({ connectionString: url })
try {
    await client.connect()
    await client.query('BEGIN')
    await client.query(sql)
    await client.query('COMMIT')
    console.log('[migrate] tabelas em dia.')
} catch (error) {
    await client.query('ROLLBACK').catch(() => {})
    console.error('[migrate] falhou:', error.message)
    process.exitCode = 1
} finally {
    await client.end()
}
