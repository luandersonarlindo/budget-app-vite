import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { createApp } from './app.js'
import { closePool, query } from './db.js'

// Uso compartilhado (passo 8): quem participa, com que papel, e o que cada papel consegue.
// Roda com TEST_DATABASE_URL (ex.: postgres://budget:budget@localhost:5435/budget).
const TEST_DB = process.env.TEST_DATABASE_URL
const KEY = 'eyJpdiI6IkFBQUFBQUFBQUFBQUFBQUEiLCJjIjoiWFhYWFhYWFhYWFhYIn0='
const PUB = 'x'.repeat(60)
const iv = 'AAAAAAAAAAAAAAAA'

describe.skipIf(!TEST_DB)('espaços divididos', () => {
    const users = ['esp-ana', 'esp-beto', 'esp-caio', 'esp-duda']
    const app = createApp({ getUserId: async (req) => req.headers.get('x-test-user') })
    const req = (user, method, path, payload) => app.request(`/api${path}`, {
        method,
        headers: { 'x-test-user': user, 'Content-Type': 'application/json' },
        body: payload === undefined ? undefined : JSON.stringify(payload)
    })
    const create = async (user, kind) => (await (await req(user, 'POST', '/spaces', { kind, displayName: user, wrappedKey: KEY, publicKey: kind === 'negocio' ? PUB : undefined })).json()).id
    const invite = async (owner, id, role) => (await (await req(owner, 'POST', `/spaces/${id}/invites`, { role, salt: iv, wrappedKey: 'A'.repeat(60) })).json()).id

    beforeAll(async () => {
        process.env.DATABASE_URL = TEST_DB
        const fs = await import('node:fs')
        await query(fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
        if ((await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t) {
            for (const id of users) {
                await query(`INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ($1, $1, $2, true, now(), now()) ON CONFLICT (id) DO NOTHING`, [id, `${id}@teste.local`])
            }
        }
    })
    beforeEach(async () => { await query('DELETE FROM space WHERE owner_id = ANY($1)', [users]) })
    afterAll(async () => {
        await query('DELETE FROM space WHERE owner_id = ANY($1)', [users])
        await query('DELETE FROM auditoria WHERE user_id = ANY($1)', [users])
        if ((await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t) await query('DELETE FROM "user" WHERE id = ANY($1)', [users])
        await closePool()
    })

    it('casa: convite de uso único; o parceiro lê e grava; quem está de fora não', async () => {
        const id = await create('esp-ana', 'casa')
        expect((await req('esp-ana', 'POST', `/spaces/${id}/invites`, { role: 'socio', salt: iv, wrappedKey: 'A'.repeat(60) })).status).toBe(400)
        const inv = await invite('esp-ana', id, 'parceiro')
        expect((await req('esp-beto', 'POST', `/spaces/${id}/invites`, { role: 'parceiro', salt: iv, wrappedKey: 'A'.repeat(60) })).status).toBe(403)
        const seen = await (await req('esp-beto', 'GET', `/invites/${inv}`)).json()
        expect(seen).toMatchObject({ kind: 'casa', role: 'parceiro', ownerName: 'esp-ana' })
        expect((await req('esp-beto', 'POST', `/invites/${inv}/accept`, { displayName: 'Beto', wrappedKey: KEY })).status).toBe(200)
        expect((await req('esp-caio', 'POST', `/invites/${inv}/accept`, { displayName: 'Caio', wrappedKey: KEY })).status).toBe(404)

        expect(await (await req('esp-beto', 'PUT', `/spaces/${id}/data`, { version: 0, iv, ciphertext: 'YQ==', keyEpoch: 0 })).json()).toEqual({ version: 1 })
        expect((await req('esp-ana', 'PUT', `/spaces/${id}/data`, { version: 0, iv, ciphertext: 'Yg==', keyEpoch: 0 })).status).toBe(409)
        expect(await (await req('esp-ana', 'GET', `/spaces/${id}/data`)).json()).toMatchObject({ version: 1, ciphertext: 'YQ==' })
        expect((await req('esp-caio', 'GET', `/spaces/${id}/data`)).status).toBe(403)
        expect((await req('esp-caio', 'GET', `/spaces/${id}/members`)).status).toBe(403)
    })

    it('sair não precisa do dono; só o dono tira alguém e apaga tudo', async () => {
        const id = await create('esp-ana', 'casa')
        await req('esp-beto', 'POST', `/invites/${await invite('esp-ana', id, 'parceiro')}/accept`, { displayName: 'Beto', wrappedKey: KEY })
        expect((await req('esp-beto', 'DELETE', `/spaces/${id}/members/esp-ana`)).status).toBe(403)
        expect((await req('esp-ana', 'DELETE', `/spaces/${id}/members/esp-ana`)).status).toBe(400)
        expect((await req('esp-beto', 'DELETE', `/spaces/${id}/members/esp-beto`)).status).toBe(204)
        expect((await req('esp-beto', 'GET', `/spaces/${id}/data`)).status).toBe(403)
        expect((await req('esp-beto', 'DELETE', `/spaces/${id}`)).status).toBe(403)
        expect((await req('esp-ana', 'DELETE', `/spaces/${id}`)).status).toBe(204)
        expect((await (await req('esp-ana', 'GET', '/spaces')).json()).spaces).toEqual([])
    })

    it('negócio: o caixa só manda vendas; não lê dados, histórico, fila nem pessoas', async () => {
        const id = await create('esp-ana', 'negocio')
        const inv = (await (await req('esp-ana', 'POST', `/spaces/${id}/invites`, { role: 'caixa' })).json()).id
        expect((await req('esp-duda', 'POST', `/invites/${inv}/accept`, { displayName: 'Duda' })).status).toBe(200)
        const mine = (await (await req('esp-duda', 'GET', '/spaces')).json()).spaces[0]
        expect(mine).toMatchObject({ role: 'caixa', wrappedKey: null, publicKey: PUB, ownerName: 'esp-ana' })
        for (const path of ['data', 'log', 'inbox', 'members']) expect((await req('esp-duda', 'GET', `/spaces/${id}/${path}`)).status).toBe(403)
        expect((await req('esp-duda', 'PUT', `/spaces/${id}/data`, { version: 0, iv, ciphertext: 'YQ==', keyEpoch: 0 })).status).toBe(403)
        expect((await req('esp-duda', 'PUT', `/spaces/${id}/key`, { wrappedKey: KEY, keyEpoch: 0 })).status).toBe(403)
        expect((await req('esp-duda', 'POST', `/spaces/${id}/inbox`, { payload: 'z'.repeat(60) })).status).toBe(201)
        const inbox = (await (await req('esp-ana', 'GET', `/spaces/${id}/inbox`)).json()).entries
        expect(inbox).toHaveLength(1)
        expect(inbox[0]).toMatchObject({ userId: 'esp-duda', payload: 'z'.repeat(60) })
        expect((await req('esp-ana', 'POST', `/spaces/${id}/inbox/clear`, { ids: [inbox[0].id] })).status).toBe(204)
        expect((await (await req('esp-ana', 'GET', `/spaces/${id}/inbox`)).json()).entries).toEqual([])
    })

    it('contador (RF-50): lê dados, histórico e pessoas; não grava nada', async () => {
        const id = await create('esp-ana', 'negocio')
        await req('esp-ana', 'PUT', `/spaces/${id}/data`, { version: 0, iv, ciphertext: 'YQ==', keyEpoch: 0 })
        expect((await req('esp-caio', 'POST', `/invites/${await invite('esp-ana', id, 'contador')}/accept`, { displayName: 'Contador', wrappedKey: KEY })).status).toBe(200)
        expect((await (await req('esp-caio', 'GET', '/spaces')).json()).spaces[0]).toMatchObject({ role: 'contador', wrappedKey: KEY })
        for (const path of ['data', 'log', 'members', 'inbox']) expect((await req('esp-caio', 'GET', `/spaces/${id}/${path}`)).status).toBe(200)
        expect((await req('esp-caio', 'PUT', `/spaces/${id}/data`, { version: 1, iv, ciphertext: 'Yg==', keyEpoch: 0 })).status).toBe(403)
        expect((await req('esp-caio', 'POST', `/spaces/${id}/log`, { entries: [{ iv, ciphertext: 'YQ==' }] })).status).toBe(403)
        expect((await req('esp-caio', 'POST', `/spaces/${id}/inbox`, { payload: 'z'.repeat(60) })).status).toBe(403)
        expect((await req('esp-caio', 'POST', `/spaces/${id}/inbox/clear`, { ids: [1] })).status).toBe(403)
        const casa = await create('esp-duda', 'casa')
        expect((await req('esp-duda', 'POST', `/spaces/${casa}/invites`, { role: 'contador', salt: iv, wrappedKey: 'A'.repeat(60) })).status).toBe(400)
    })

    it('histórico do negócio só cresce e é o mesmo para todos os sócios (RF-46)', async () => {
        const id = await create('esp-ana', 'negocio')
        await req('esp-beto', 'POST', `/invites/${await invite('esp-ana', id, 'socio')}/accept`, { displayName: 'Beto', wrappedKey: KEY })
        expect((await req('esp-beto', 'POST', `/spaces/${id}/log`, { entries: [{ iv, ciphertext: 'YQ==' }] })).status).toBe(204)
        expect((await req('esp-ana', 'POST', `/spaces/${id}/log`, { entries: [{ iv, ciphertext: 'Yg==' }] })).status).toBe(204)
        const ana = (await (await req('esp-ana', 'GET', `/spaces/${id}/log`)).json()).entries
        const beto = (await (await req('esp-beto', 'GET', `/spaces/${id}/log`)).json()).entries
        expect(ana).toEqual(beto)
        expect(ana.map((entry) => entry.userId)).toEqual(['esp-ana', 'esp-beto'])
        for (const method of ['DELETE', 'PUT', 'PATCH']) expect((await req('esp-ana', method, `/spaces/${id}/log`)).status).toBe(404)
    })

    it('apagar a conta do dono apaga o espaço; a de quem participa só tira a pessoa', async () => {
        const id = await create('esp-caio', 'casa')
        await req('esp-ana', 'POST', `/invites/${await invite('esp-caio', id, 'parceiro')}/accept`, { displayName: 'Ana', wrappedKey: KEY })
        const hasUsers = (await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t
        if (!hasUsers) return
        await query('DELETE FROM "user" WHERE id = $1', ['esp-ana'])
        expect((await query('SELECT count(*)::int AS n FROM space_member WHERE space_id = $1', [id])).rows[0].n).toBe(1)
        await query('DELETE FROM "user" WHERE id = $1', ['esp-caio'])
        expect((await query('SELECT count(*)::int AS n FROM space WHERE id = $1', [id])).rows[0].n).toBe(0)
        for (const uid of ['esp-ana', 'esp-caio']) await query(`INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ($1, $1, $2, true, now(), now())`, [uid, `${uid}@teste.local`])
    })

    it('troca de chave (D7, opção C): quem sai marca o espaço; o dono troca; quem ficou recebe a nova', async () => {
        const MEMBER = 'y'.repeat(60)
        const id = await create('esp-ana', 'negocio')
        await req('esp-ana', 'PUT', `/spaces/${id}/data`, { version: 0, iv, ciphertext: 'YQ==', keyEpoch: 0 })
        await req('esp-beto', 'POST', `/invites/${await invite('esp-ana', id, 'socio')}/accept`, { displayName: 'Beto', wrappedKey: KEY, publicKey: MEMBER })
        await req('esp-caio', 'POST', `/invites/${await invite('esp-ana', id, 'contador')}/accept`, { displayName: 'Caio', wrappedKey: KEY })
        const open = await invite('esp-ana', id, 'socio')
        expect((await (await req('esp-ana', 'GET', '/spaces')).json()).spaces[0]).toMatchObject({ keyEpoch: 0, rekeyNeeded: false })

        // O caixa sair não pede troca (ele nunca teve a chave).
        const cx = (await (await req('esp-ana', 'POST', `/spaces/${id}/invites`, { role: 'caixa' })).json()).id
        await req('esp-duda', 'POST', `/invites/${cx}/accept`, { displayName: 'Duda' })
        expect((await req('esp-duda', 'DELETE', `/spaces/${id}/members/esp-duda`)).status).toBe(204)
        expect((await (await req('esp-ana', 'GET', '/spaces')).json()).spaces[0].rekeyNeeded).toBe(false)

        // O contador sai: o espaço fica marcado, o convite aberto (com a chave velha) some e não sai outro até a troca.
        expect((await req('esp-caio', 'DELETE', `/spaces/${id}/members/esp-caio`)).status).toBe(204)
        expect((await (await req('esp-ana', 'GET', '/spaces')).json()).spaces[0].rekeyNeeded).toBe(true)
        expect((await (await req('esp-beto', 'GET', '/spaces')).json()).spaces[0].rekeyNeeded).toBe(false)
        expect((await req('esp-duda', 'GET', `/invites/${open}`)).status).toBe(404)
        expect((await req('esp-ana', 'POST', `/spaces/${id}/invites`, { role: 'socio', salt: iv, wrappedKey: 'A'.repeat(60) })).status).toBe(409)

        // Só o dono vê as chaves públicas e troca a chave.
        expect((await req('esp-beto', 'GET', `/spaces/${id}/member-keys`)).status).toBe(403)
        expect((await (await req('esp-ana', 'GET', `/spaces/${id}/member-keys`)).json()).members).toEqual([{ userId: 'esp-beto', publicKey: MEMBER }])
        const rekey = { version: 1, keyEpoch: 0, iv, ciphertext: 'Yw==', wrappedKey: KEY, publicKey: 'p'.repeat(60), memberKeys: [{ userId: 'esp-beto', sealed: 's'.repeat(60) }] }
        expect((await req('esp-beto', 'POST', `/spaces/${id}/rekey`, rekey)).status).toBe(403)
        expect((await req('esp-ana', 'POST', `/spaces/${id}/rekey`, { ...rekey, version: 0 })).status).toBe(409)
        expect(await (await req('esp-ana', 'POST', `/spaces/${id}/rekey`, rekey)).json()).toEqual({ version: 2, keyEpoch: 1 })
        expect((await req('esp-ana', 'POST', `/spaces/${id}/rekey`, { ...rekey, version: 2 })).status).toBe(409)

        const ana = (await (await req('esp-ana', 'GET', '/spaces')).json()).spaces[0]
        expect(ana).toMatchObject({ keyEpoch: 1, rekeyNeeded: false, publicKey: 'p'.repeat(60) })
        const beto = (await (await req('esp-beto', 'GET', '/spaces')).json()).spaces[0]
        expect(beto).toMatchObject({ keyEpoch: 1, pendingKey: 's'.repeat(60) })

        // Gravar com a chave velha é recusado; com a nova, passa.
        expect((await req('esp-beto', 'PUT', `/spaces/${id}/data`, { version: 2, iv, ciphertext: 'ZA==', keyEpoch: 0 })).status).toBe(409)
        expect((await req('esp-beto', 'PUT', `/spaces/${id}/key`, { wrappedKey: KEY, keyEpoch: 0 })).status).toBe(409)
        expect((await req('esp-beto', 'PUT', `/spaces/${id}/key`, { wrappedKey: KEY, keyEpoch: 1 })).status).toBe(204)
        expect((await (await req('esp-beto', 'GET', '/spaces')).json()).spaces[0].pendingKey).toBeNull()
        expect(await (await req('esp-beto', 'PUT', `/spaces/${id}/data`, { version: 2, iv, ciphertext: 'ZA==', keyEpoch: 1 })).json()).toEqual({ version: 3 })
    })

    it('quem não tem par de chaves perde a chave na troca e precisa de convite novo', async () => {
        const id = await create('esp-ana', 'casa')
        await req('esp-beto', 'POST', `/invites/${await invite('esp-ana', id, 'parceiro')}/accept`, { displayName: 'Beto', wrappedKey: KEY })
        await req('esp-ana', 'DELETE', `/spaces/${id}/members/esp-beto`)
        const rekey = { version: 0, keyEpoch: 0, iv, ciphertext: 'Yw==', wrappedKey: KEY, memberKeys: [] }
        expect((await req('esp-ana', 'POST', `/spaces/${id}/rekey`, rekey)).status).toBe(200)
        const inv = await invite('esp-ana', id, 'parceiro')
        await req('esp-caio', 'POST', `/invites/${inv}/accept`, { displayName: 'Caio', wrappedKey: KEY })
        await query("UPDATE space SET rekey_needed = true WHERE id = $1", [id])
        expect((await req('esp-ana', 'POST', `/spaces/${id}/rekey`, { ...rekey, version: 1, keyEpoch: 1 })).status).toBe(200)
        expect((await (await req('esp-caio', 'GET', '/spaces')).json()).spaces[0]).toMatchObject({ wrappedKey: null, pendingKey: null, keyEpoch: 2 })
    })
})
