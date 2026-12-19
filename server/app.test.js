import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { createApp } from './app.js'
import { closePool, query } from './db.js'

const json = (body) => ({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
const iv = 'AAAAAAAAAAAAAAAA'

describe('API sem login', () => {
    const app = createApp()

    it('rotas do cofre pedem login', async () => {
        expect((await app.request('/api/vault')).status).toBe(401)
        expect((await app.request('/api/vault', json({ version: 0, iv, ciphertext: 'YQ==' }))).status).toBe(401)
    })

    it('rota desconhecida responde 404 em JSON, sem cache', async () => {
        const res = await app.request('/api/nada')
        expect(res.status).toBe(404)
        expect(await res.json()).toEqual({ error: 'Rota não encontrada.' })
        expect(res.headers.get('Cache-Control')).toBe('no-store')
    })
})

// Testes com banco: rodam quando TEST_DATABASE_URL aponta para um Postgres de teste
// (ex.: o do Docker: TEST_DATABASE_URL=postgres://budget:budget@localhost:5435/budget npm test).
const TEST_DB = process.env.TEST_DATABASE_URL

describe.skipIf(!TEST_DB)('cofre com banco', () => {
    const users = ['teste-ana', 'teste-bia']
    const app = createApp({ getUserId: async (req) => req.headers.get('x-test-user') })
    const as = (user, init = {}) => ({ ...init, headers: { ...(init.headers || {}), 'x-test-user': user } })

    beforeAll(async () => {
        process.env.DATABASE_URL = TEST_DB
        const fs = await import('node:fs')
        await query(fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
        // O cofre é ligado à tabela "user" do Better Auth (se ela existir): cria as duas pessoas de teste.
        const hasUsers = (await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t
        if (hasUsers) {
            for (const id of users) {
                await query(
                    `INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ($1, $1, $2, true, now(), now())
                     ON CONFLICT (id) DO NOTHING`,
                    [id, `${id}@teste.local`]
                )
            }
        }
    })
    beforeEach(async () => {
        await query('DELETE FROM vault WHERE user_id = ANY($1)', [users])
        await query('DELETE FROM key_wrap WHERE user_id = ANY($1)', [users])
    })
    afterAll(async () => {
        await query('DELETE FROM vault WHERE user_id = ANY($1)', [users])
        await query('DELETE FROM key_wrap WHERE user_id = ANY($1)', [users])
        await query('DELETE FROM auditoria WHERE user_id = ANY($1)', [users])
        if ((await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t) await query('DELETE FROM "user" WHERE id = ANY($1)', [users])
        await closePool()
    })

    it('health confere o banco', async () => {
        expect(await (await app.request('/api/health')).json()).toMatchObject({ ok: true, database: 'ok', config: { DATABASE_URL: true } })
    })

    it('cria, lê, e responde 304 quando nada mudou', async () => {
        expect((await app.request('/api/vault', as('teste-ana'))).status).toBe(204)
        const created = await app.request('/api/vault', as('teste-ana', json({ version: 0, iv, ciphertext: 'b2k=' })))
        expect(await created.json()).toEqual({ version: 1 })
        const read = await app.request('/api/vault', as('teste-ana'))
        expect(read.headers.get('ETag')).toBe('"1"')
        expect(await read.json()).toMatchObject({ version: 1, iv, ciphertext: 'b2k=' })
        expect((await app.request('/api/vault', as('teste-ana', { headers: { 'If-None-Match': '"1"' } }))).status).toBe(304)
    })

    it('detecta conflito: o segundo aparelho recebe a versão atual (409)', async () => {
        await app.request('/api/vault', as('teste-ana', json({ version: 0, iv, ciphertext: 'YQ==' })))
        expect(await (await app.request('/api/vault', as('teste-ana', json({ version: 1, iv, ciphertext: 'Yg==' })))).json()).toEqual({ version: 2 })
        const late = await app.request('/api/vault', as('teste-ana', json({ version: 1, iv, ciphertext: 'Yw==' })))
        expect(late.status).toBe(409)
        expect((await late.json()).current).toMatchObject({ version: 2, ciphertext: 'Yg==' })
        const twice = await app.request('/api/vault', as('teste-ana', json({ version: 0, iv, ciphertext: 'ZA==' })))
        expect(twice.status).toBe(409)
    })

    it('cada pessoa só vê o próprio cofre', async () => {
        await app.request('/api/vault', as('teste-ana', json({ version: 0, iv, ciphertext: 'YQ==' })))
        expect((await app.request('/api/vault', as('teste-bia'))).status).toBe(204)
    })

    it('recusa dados fora do formato', async () => {
        for (const body of [{ version: -1, iv, ciphertext: 'YQ==' }, { version: 0, iv: 'curto', ciphertext: 'YQ==' }, { version: 0, iv, ciphertext: 'não é base64!' }, { version: 0, iv, ciphertext: 'YQ==', extra: 1 }]) {
            expect((await app.request('/api/vault', as('teste-ana', json(body)))).status).toBe(400)
        }
        expect((await app.request('/api/vault', as('teste-ana', { method: 'PUT', body: 'lixo' }))).status).toBe(400)
    })

    const post = (body) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const wrap = (kind, label = 'Código') => ({ kind, label, salt: 'A'.repeat(24), wrappedKey: 'B'.repeat(80) })

    it('guarda um código de recuperação por pessoa (o novo substitui o antigo)', async () => {
        await query("DELETE FROM auditoria WHERE user_id = 'teste-ana'")
        expect((await app.request('/api/keys', as('teste-ana', post(wrap('recovery'))))).status).toBe(201)
        expect((await query("SELECT acao FROM auditoria WHERE user_id = 'teste-ana'")).rows.map((r) => r.acao)).toEqual(['codigo_recuperacao_criado'])
        expect((await app.request('/api/keys', as('teste-ana', post(wrap('recovery', 'Novo'))))).status).toBe(201)
        const { keys } = await (await app.request('/api/keys', as('teste-ana'))).json()
        expect(keys.map((k) => [k.kind, k.label, k.expiresAt])).toEqual([['recovery', 'Novo', null]])
    })

    it('códigos de outro aparelho vencem e têm limite', async () => {
        for (let i = 0; i < 3; i += 1) expect((await app.request('/api/keys', as('teste-ana', post(wrap('device'))))).status).toBe(201)
        expect((await app.request('/api/keys', as('teste-ana', post(wrap('device'))))).status).toBe(429)
        const { keys } = await (await app.request('/api/keys', as('teste-ana'))).json()
        expect(keys.every((k) => k.kind === 'device' && new Date(k.expiresAt) > new Date())).toBe(true)
        await query("UPDATE key_wrap SET expires_at = now() - interval '1 minute' WHERE user_id = 'teste-ana'")
        expect((await (await app.request('/api/keys', as('teste-ana'))).json()).keys).toEqual([])
    })

    it('cada pessoa só vê e apaga as próprias chaves', async () => {
        const { id } = await (await app.request('/api/keys', as('teste-ana', post(wrap('recovery'))))).json()
        expect((await (await app.request('/api/keys', as('teste-bia'))).json()).keys).toEqual([])
        expect((await app.request(`/api/keys/${id}`, as('teste-bia', { method: 'DELETE' }))).status).toBe(404)
        expect((await app.request(`/api/keys/${id}`, as('teste-ana', { method: 'DELETE' }))).status).toBe(204)
    })

    it('recomeçar a cópia apaga o cofre e as chaves só de quem pediu', async () => {
        await query("DELETE FROM auditoria WHERE user_id = 'teste-ana'")
        for (const user of ['teste-ana', 'teste-bia']) {
            await app.request('/api/keys', as(user, post(wrap('recovery'))))
            await app.request('/api/vault', as(user, json({ version: 0, iv, ciphertext: 'YQ==' })))
        }
        expect((await app.request('/api/vault', as('teste-ana', { method: 'DELETE' }))).status).toBe(204)
        expect((await app.request('/api/vault', as('teste-ana'))).status).toBe(204)
        expect((await (await app.request('/api/keys', as('teste-ana'))).json()).keys).toEqual([])
        expect((await app.request('/api/vault', as('teste-bia'))).status).toBe(200)
        expect((await (await app.request('/api/keys', as('teste-bia'))).json()).keys).toHaveLength(1)
        expect((await query("SELECT acao FROM auditoria WHERE user_id = 'teste-ana'")).rows.map((r) => r.acao)).toContain('copia_recomecada')
        expect((await app.request('/api/vault', { method: 'DELETE' })).status).toBe(401)
    })

    it('recusa embrulho fora do formato', async () => {
        expect((await app.request('/api/keys', as('teste-ana', post({ ...wrap('recovery'), kind: 'admin' })))).status).toBe(400)
        expect((await app.request('/api/keys', as('teste-ana', post({ ...wrap('recovery'), wrappedKey: 'curto' })))).status).toBe(400)
    })

    it('baixa tudo o que a conta guarda, sem a chave aberta (RF-41)', async () => {
        await app.request('/api/vault', as('teste-ana', json({ version: 0, iv, ciphertext: 'YQ==' })))
        await app.request('/api/keys', as('teste-ana', post(wrap('recovery'))))
        const res = await app.request('/api/account/export', as('teste-ana'))
        expect(res.headers.get('Content-Disposition')).toMatch(/attachment/)
        const data = await res.json()
        expect(data.user.email).toBe('teste-ana@teste.local')
        expect(data.vault).toMatchObject({ version: 1, ciphertext: 'YQ==' })
        expect(data.keyWraps).toEqual([expect.objectContaining({ kind: 'recovery' })])
        expect(JSON.stringify(data)).not.toContain('wrapped_key')
    })

    it('apagar a conta exige digitar APAGAR e leva tudo junto', async () => {
        await app.request('/api/vault', as('teste-bia', json({ version: 0, iv, ciphertext: 'YQ==' })))
        const del = (body) => as('teste-bia', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        expect((await app.request('/api/account', del({ confirm: 'apagar' }))).status).toBe(400)
        expect((await app.request('/api/account', del({ confirm: 'APAGAR' }))).status).toBe(204)
        expect((await query('SELECT count(*)::int n FROM vault WHERE user_id = $1', ['teste-bia'])).rows[0].n).toBe(0)
        expect((await query('SELECT count(*)::int n FROM "user" WHERE id = $1', ['teste-bia'])).rows[0].n).toBe(0)
        // A trilha de auditoria continua, só com o id.
        expect((await query("SELECT count(*)::int n FROM auditoria WHERE user_id = 'teste-bia' AND acao = 'conta_apagada'")).rows[0].n).toBeGreaterThan(0)
        await query(`INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ('teste-bia', 'teste-bia', 'teste-bia@teste.local', true, now(), now()) ON CONFLICT (id) DO NOTHING`)
    })

    it('pessoa de confiança (RF-43): até 3 códigos, sem prazo', async () => {
        for (let i = 0; i < 3; i += 1) expect((await app.request('/api/keys', as('teste-ana', post(wrap('trusted', `Pessoa ${i}`))))).status).toBe(201)
        expect((await app.request('/api/keys', as('teste-ana', post(wrap('trusted', 'Quarta'))))).status).toBe(429)
        const { keys } = await (await app.request('/api/keys', as('teste-ana'))).json()
        expect(keys.filter((k) => k.kind === 'trusted' && k.expiresAt === null)).toHaveLength(3)
    })
})
