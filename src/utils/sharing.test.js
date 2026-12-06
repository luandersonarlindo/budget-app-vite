import { describe, expect, it } from 'vitest'
import { applySales, baseIds, buildHomeDoc, businessChanges, mergePeriods, inviteLink, inviteMessage, monthShared, myEntries, parseInviteHash } from './sharing'
import {
    decryptAny, newInboxKeys, newMemberKeys, newSpaceKey, openFromOwner, openInbox, openKeyBundle, sealForInbox, sealForMember, sealKey
} from './spaceCrypto'
import { decryptVault, encryptVault, generateDataKey, unwrapDataKey, wrapDataKey } from './vaultCrypto'

const budgets = [{
    id: 'b1', month: '2026-12', categories: [
        { id: 'casa', name: 'Casa', expenses: [
            { id: 'e1', description: 'Mercado', value: 200, date: '2026-12-03', shared: 'S' },
            { id: 'e2', description: 'Batom', value: 30, date: '2026-12-04' },
            { id: 'e3', description: 'Luz', value: 90.5, date: '2026-12-01', shared: 'outro' }
        ] }
    ]
}]

describe('casa dividida', () => {
    it('só sobe o que foi marcado como "Dividido" neste espaço; "Só minha" fica no aparelho', () => {
        const mine = myEntries(budgets, 'S', 'ana', 'Ana')
        expect(mine).toEqual([{ id: 'e1', month: '2026-12', type: 'Casa', description: 'Mercado', value: 200, date: '2026-12-03', by: 'ana', byName: 'Ana' }])
    })

    it('cada pessoa troca só os próprios lançamentos; os da outra ficam como estão', () => {
        const remote = { entries: [{ id: 'x', by: 'beto', value: 10 }, { id: 'old', by: 'ana', value: 5 }] }
        const doc = buildHomeDoc(remote, myEntries(budgets, 'S', 'ana', 'Ana'), 'ana')
        expect(doc.entries.map((entry) => entry.id)).toEqual(['e1', 'x'])
    })

    it('o mês mostra a lista por data e o total, sem separar por pessoa', () => {
        const { list, total } = monthShared([
            { id: 'a', month: '2026-12', date: '2026-12-05', value: 10.1, by: 'ana' },
            { id: 'b', month: '2026-12', date: '2026-12-02', value: 20.2, by: 'beto' },
            { id: 'c', month: '2026-11', date: '2026-11-30', value: 99, by: 'beto' }
        ], '2026-12')
        expect(list.map((entry) => entry.id)).toEqual(['b', 'a'])
        expect(total).toBe(30.3)
    })
})

describe('histórico do negócio (RF-46)', () => {
    const before = { businessPeriods: [{ id: 'p', name: 'Dezembro', incomes: [{ id: 'i1', description: 'Bolo', value: 50, status: 'recebido' }], expenses: [{ id: 'g1', description: 'Farinha', value: 20 }] }] }

    it('diz quem lançou, mudou e apagou, com o valor de antes', () => {
        const after = { businessPeriods: [{ id: 'p', name: 'Dezembro', incomes: [{ id: 'i1', description: 'Bolo', value: 45, status: 'recebido' }, { id: 'i2', description: 'Torta', value: 80 }], expenses: [] }] }
        expect(businessChanges(before, after).map((text) => text.replace(/\u00a0/g, ' '))).toEqual([
            'mudou a venda "Bolo" (R$ 50,00) em Dezembro: valor de R$ 50,00 para R$ 45,00',
            'lançou a venda "Torta" (R$ 80,00) em Dezembro',
            'apagou o gasto "Farinha" (R$ 20,00) em Dezembro'
        ])
    })

    it('período novo e período apagado', () => {
        const after = { businessPeriods: [{ id: 'q', name: 'Janeiro', incomes: [], expenses: [] }] }
        expect(businessChanges(before, after)).toEqual(['criou o período "Janeiro"', 'apagou o período "Dezembro" com 2 lançamentos'])
        expect(businessChanges(before, before)).toEqual([])
    })
})

describe('junção do negócio dividido', () => {
    it('mantém os ids, junta os lançamentos e o histórico não vê nada mudar quando um lado está vazio', () => {
        const remote = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 1 }], expenses: [] }]
        expect(mergePeriods([], remote)).toEqual(remote)
        expect(businessChanges({ businessPeriods: remote }, { businessPeriods: mergePeriods([], remote) })).toEqual([])
        const local = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 2 }, { id: 'b', value: 3 }], expenses: [] }, { id: 'q', name: 'Jan', incomes: [], expenses: [] }]
        expect(mergePeriods(local, remote)).toEqual(local)
        expect(mergePeriods([{ id: 'p', name: 'Dez', incomes: [], expenses: [] }], remote)[0].incomes).toEqual([{ id: 'a', value: 1 }])
    })

    // D7, opção C: numa junção (os dois lados mudaram), o que foi apagado não pode voltar.
    const synced = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 1 }, { id: 'b', value: 2 }], expenses: [] }, { id: 'q', name: 'Nov', incomes: [{ id: 'c', value: 3 }], expenses: [] }]
    const base = baseIds(synced)

    it('o que um lado apagou não volta, e o que o outro lançou entra', () => {
        const local = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 1 }, { id: 'n1', value: 9 }], expenses: [] }, synced[1]]
        const remote = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 1 }, { id: 'b', value: 2 }, { id: 'n2', value: 8 }], expenses: [] }]
        const merged = mergePeriods(local, remote, base)
        expect(merged.map((period) => period.id)).toEqual(['p'])
        expect(merged[0].incomes.map((item) => item.id)).toEqual(['a', 'n1', 'n2'])
        expect(mergePeriods(remote, local, base)[0].incomes.map((item) => item.id).sort()).toEqual(['a', 'n1', 'n2'])
    })

    it('período apagado de um lado continua se o outro lançou algo novo nele', () => {
        const local = [synced[0]]
        const remote = [synced[0], { ...synced[1], incomes: [...synced[1].incomes, { id: 'novo', value: 5 }] }]
        expect(mergePeriods(local, remote, base).map((period) => period.id)).toEqual(['p', 'q'])
    })

    it('sem a base, junta tudo como antes', () => {
        const local = [{ id: 'p', name: 'Dez', incomes: [{ id: 'a', value: 1 }], expenses: [] }]
        expect(mergePeriods(local, synced)[0].incomes.map((item) => item.id)).toEqual(['a', 'b'])
        expect(mergePeriods(local, synced).map((period) => period.id)).toEqual(['p', 'q'])
    })
})

describe('caixa (RF-48)', () => {
    it('as vendas entram no período mais recente, uma vez só, com quem lançou', () => {
        const periods = [{ id: 'a', name: 'Nov', incomes: [], expenses: [] }, { id: 'b', name: 'Dez', incomes: [], expenses: [] }]
        const sale = { id: 's1', value: '12.5', description: 'Pastel', payment: 'pix', date: '2026-12-05', byName: 'Duda' }
        const first = applySales(periods, [sale])
        expect(first.periods[1].incomes).toEqual([{ id: 's1', description: 'Pastel', value: 12.5, date: '2026-12-05', status: 'recebido', customer: '', phone: '', payment: 'pix', cashier: 'Duda' }])
        expect(applySales(first.periods, [sale]).added).toEqual([])
        expect(applySales([], [sale]).periods[0].name).toBe('Vendas do caixa')
        expect(applySales(periods, [{ id: 'z', value: -1 }]).added).toEqual([])
    })
})

describe('convite', () => {
    it('o código não vai no link nem na mensagem, e a mensagem diz o que a pessoa vai ver', () => {
        const id = '0b9d6f0e-1c2a-4f3b-9a8e-7d6c5b4a3f21'
        const link = inviteLink('https://app.exemplo', id)
        expect(link).toBe(`https://app.exemplo/dashboard#convite=${id}`)
        expect(parseInviteHash(new URL(link).hash)).toEqual({ id, code: null })
        expect(parseInviteHash(`#convite=${id}.ABCD1234WXYZ`)).toEqual({ id, code: 'ABCD1234WXYZ' })
        expect(parseInviteHash('#outra-coisa')).toBeNull()
        expect(inviteMessage({ kind: 'negocio', role: 'caixa', ownerName: 'Ana', link })).toMatch(/Não vai ver o resultado/)
        expect(inviteMessage({ kind: 'negocio', role: 'caixa', ownerName: 'Ana', link })).not.toMatch(/código/)
        expect(inviteMessage({ kind: 'casa', role: 'parceiro', ownerName: 'Ana', link })).toMatch(/Ana vai dizer um código para você, por telefone ou pessoalmente/)
    })
})

describe('criptografia do espaço', () => {
    it('a chave do espaço passa pela chave da cópia e pelo código do convite sem aparecer aberta', async () => {
        const dataKey = await generateDataKey()
        const spaceKey = await newSpaceKey()
        const sealed = await sealKey(dataKey, spaceKey)
        expect(sealed.length).toBeLessThanOrEqual(2000)
        const { key: reopened } = await openKeyBundle(dataKey, sealed)
        const box = await encryptVault(spaceKey, { entries: [1] })
        expect(await decryptVault(reopened, box)).toEqual({ entries: [1] })
        await expect(openKeyBundle(await generateDataKey(), sealed)).rejects.toThrow()

        const invite = await wrapDataKey(spaceKey, 'ABCD1234WXYZ')
        expect(await decryptVault(await unwrapDataKey(invite, 'abcd-1234-wxyz'), box)).toEqual({ entries: [1] })
    })

    it('o caixa tranca a venda com a chave pública; só a privada abre', async () => {
        const keys = await newInboxKeys()
        const payload = await sealForInbox(keys.publicKey, { id: 's', value: 5 })
        expect(payload.length).toBeLessThan(4096)
        expect(await openInbox(keys.privateKey, payload)).toEqual({ id: 's', value: 5 })
        await expect(openInbox((await newInboxKeys()).privateKey, payload)).rejects.toThrow()
    })

    it('troca de chave: quem ficou abre a chave nova; quem saiu, com a chave velha, não abre os dados novos', async () => {
        const oldKey = await newSpaceKey()
        const stays = await newMemberKeys()
        const left = await newMemberKeys()
        const bundle = await sealKey(await generateDataKey(), oldKey, stays.privateKey)
        expect(bundle.length).toBeLessThanOrEqual(2000)

        const newKey = await newSpaceKey()
        const sealed = await sealForMember(stays.publicKey, newKey)
        expect(sealed.length).toBeLessThanOrEqual(1000)
        const box = await encryptVault(newKey, { entries: [2] })
        expect(await decryptVault(await openFromOwner(stays.privateKey, sealed), box)).toEqual({ entries: [2] })
        await expect(openFromOwner(left.privateKey, sealed)).rejects.toThrow()
        await expect(decryptVault(oldKey, box)).rejects.toThrow()

        const oldLine = await encryptVault(oldKey, { text: 'antes' })
        expect(await decryptAny([newKey, oldKey], oldLine)).toEqual({ text: 'antes' })
    })

    it('a chave guardada traz a chave privada da pessoa; a antiga, sem ela, ainda abre', async () => {
        const dataKey = await generateDataKey()
        const spaceKey = await newSpaceKey()
        const pair = await newMemberKeys()
        const opened = await openKeyBundle(dataKey, await sealKey(dataKey, spaceKey, pair.privateKey))
        expect(opened.memberPrivate).toEqual(pair.privateKey)
        expect((await openKeyBundle(dataKey, await sealKey(dataKey, spaceKey))).memberPrivate).toBeNull()
    })
})
