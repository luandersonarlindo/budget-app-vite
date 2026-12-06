// Uso compartilhado de ponta a ponta (D7, opção C): o código do aparelho (spaces.js) conversando com a
// API de verdade e o Postgres do Docker. Cada pessoa é um "aparelho" com o próprio localStorage, a
// própria chave da cópia e a própria cópia do módulo (o cache de chaves não vaza de um para outro).
// Roda com TEST_DATABASE_URL (ex.: postgres://budget:budget@localhost:5435/budget).
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

const TEST_DB = globalThis.process?.env.TEST_DATABASE_URL
const holder = vi.hoisted(() => ({ device: null }))

vi.mock('./vaultCrypto', async (importOriginal) => ({
    ...(await importOriginal()),
    loadLocalKey: async () => holder.device?.local || null
}))

describe.skipIf(!TEST_DB)('dividir de ponta a ponta', () => {
    const users = ['flow-ana', 'flow-beto', 'flow-caio']
    const devices = {}
    let app
    let query
    let closePool

    // Troca de aparelho: guarda o localStorage de quem estava e põe o de quem chega.
    async function use(name) {
        if (holder.device) {
            const saved = {}
            for (let i = 0; i < localStorage.length; i += 1) saved[localStorage.key(i)] = localStorage.getItem(localStorage.key(i))
            holder.device.storage = saved
        }
        const device = devices[name]
        localStorage.clear()
        Object.entries(device.storage).forEach(([key, value]) => localStorage.setItem(key, value))
        holder.device = device
        return device.mod
    }
    const periods = () => JSON.parse(localStorage.getItem('businessPeriods') || '[]')
    const setPeriods = (list) => localStorage.setItem('businessPeriods', JSON.stringify(list))
    const ids = (list) => list.flatMap((period) => (period.incomes || []).map((item) => item.id)).sort()

    beforeAll(async () => {
        globalThis.process.env.DATABASE_URL = TEST_DB
        const fs = await import('node:fs')
        ;({ query, closePool } = await import('../../server/db.js'))
        const { createApp } = await import('../../server/app.js')
        await query(fs.readFileSync(new URL('../../server/schema.sql', import.meta.url), 'utf8'))
        if ((await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t) {
            for (const id of users) {
                await query(`INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") VALUES ($1, $1, $2, true, now(), now()) ON CONFLICT (id) DO NOTHING`, [id, `${id}@teste.local`])
            }
        }
        await query('DELETE FROM space WHERE owner_id = ANY($1)', [users])
        app = createApp({ getUserId: async (req) => req.headers.get('x-test-user') })
        globalThis.window = { location: { origin: 'https://app.teste' }, dispatchEvent: () => true, addEventListener() {}, removeEventListener() {} }
        globalThis.fetch = (url, init = {}) => app.request(url, { ...init, headers: { ...(init.headers || {}), 'x-test-user': holder.device.userId } })
        const { generateDataKey } = await vi.importActual('./vaultCrypto')
        for (const name of ['ana', 'beto', 'caio']) {
            vi.resetModules()
            devices[name] = { userId: `flow-${name}`, local: { userId: `flow-${name}`, dataKey: await generateDataKey() }, storage: {}, mod: await import('./spaces.js') }
        }
    })

    afterAll(async () => {
        if (!query) return
        await query('DELETE FROM space WHERE owner_id = ANY($1)', [users])
        await query('DELETE FROM auditoria WHERE user_id = ANY($1)', [users])
        if ((await query(`SELECT to_regclass('public."user"') AS t`)).rows[0].t) await query('DELETE FROM "user" WHERE id = ANY($1)', [users])
        await closePool()
        delete globalThis.window
    })

    it('convite com código falado, troca de chave quando alguém sai e apagados que não voltam', async () => {
        // Ana divide o negócio e chama Beto (sócio) e Caio (contador).
        let mod = await use('ana')
        setPeriods([{ id: 'p', name: 'Dez', incomes: [{ id: 'a', description: 'A', value: 1 }, { id: 'b', description: 'B', value: 2 }], expenses: [] }])
        const spaceId = await mod.createSpace('flow-ana', 'negocio', 'Ana')
        let space = mod.readSpaces()[0]
        const toBeto = await mod.createInvite('flow-ana', space, 'socio')
        expect(toBeto.link).not.toContain(toBeto.code.replace(/-/g, ''))
        const toCaio = await mod.createInvite('flow-ana', space, 'contador')
        const idOf = (link) => link.split('convite=')[1]

        mod = await use('beto')
        await expect(mod.acceptInvite('flow-beto', { id: idOf(toBeto.link), code: 'AAAA-AAAA-AAAA' }, 'Beto')).rejects.toThrow('Código errado')
        await expect(mod.acceptInvite('flow-beto', { id: idOf(toBeto.link), code: '' }, 'Beto')).rejects.toThrow('Digite o código')
        await mod.acceptInvite('flow-beto', { id: idOf(toBeto.link), code: toBeto.code }, 'Beto')
        await mod.syncSpaces('flow-beto')
        expect(ids(periods())).toEqual(['a', 'b'])

        mod = await use('caio')
        await mod.acceptInvite('flow-caio', { id: idOf(toCaio.link), code: toCaio.code }, 'Caio')
        const caioSpace = mod.readSpaces()[0]
        expect(ids((await mod.readBusinessDoc('flow-caio', caioSpace)).businessPeriods)).toEqual(['a', 'b'])
        await mod.leaveSpace('flow-caio', caioSpace)

        // Ana sincroniza: a chave é trocada. Beto recebe a nova; Caio, não.
        mod = await use('ana')
        await mod.syncSpaces('flow-ana')
        space = mod.readSpaces()[0]
        expect(space).toMatchObject({ keyEpoch: 1, rekeyNeeded: false })
        const row = (await query('SELECT key_epoch, rekey_needed FROM space WHERE id = $1', [spaceId])).rows[0]
        expect(row).toEqual({ key_epoch: 1, rekey_needed: false })

        // Os dois mudam ao mesmo tempo: Ana apaga "a"; Beto apaga "b" e lança "n".
        setPeriods([{ ...periods()[0], incomes: periods()[0].incomes.filter((item) => item.id !== 'a') }])
        await mod.syncSpaces('flow-ana')

        mod = await use('beto')
        setPeriods([{ ...periods()[0], incomes: [...periods()[0].incomes.filter((item) => item.id !== 'b'), { id: 'n', description: 'N', value: 9 }] }])
        await mod.syncSpaces('flow-beto')
        expect(mod.readSpaces()[0]).toMatchObject({ keyEpoch: 1, pendingKey: null })
        expect(ids(periods())).toEqual(['n'])

        mod = await use('ana')
        await mod.syncSpaces('flow-ana')
        expect(ids(periods())).toEqual(['n'])

        // O histórico de antes da troca continua legível com a chave nova.
        const history = await mod.readHistory('flow-ana', mod.readSpaces()[0])
        expect(history.some((line) => line.text === '(linha que não deu para abrir)')).toBe(false)
        expect(history.map((line) => line.text)).toEqual(expect.arrayContaining(['começou a dividir o negócio', 'trocou a chave do negócio porque alguém saiu']))

        // Caio, que saiu, não lê mais nada, nem com a chave velha.
        mod = await use('caio')
        await expect(mod.readBusinessDoc('flow-caio', caioSpace)).rejects.toThrow()
    })
})
