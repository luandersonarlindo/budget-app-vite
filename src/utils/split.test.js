import { describe, expect, it } from 'vitest'
import { normalizeSplit, settleUp } from './split'

const budget = (share, expenses) => ({ split: { people: ['Rafael', 'Thaís'], share }, categories: [{ expenses }] })

describe('acerto do mês entre duas pessoas (RF-19)', () => {
    it('Thaís deve R$ 80 a Rafael no 50/50', () => {
        const result = settleUp(budget(50, [{ value: 300, paidBy: 0 }, { value: 140, paidBy: 1 }]))
        expect(result).toMatchObject({ total: 440, paid: [300, 140], fair: [220, 220], amount: 80, debtor: 1, creditor: 0 })
    })

    it('respeita 60/40 e conta gasto sem "quem pagou" como da primeira pessoa', () => {
        const result = settleUp(budget(60, [{ value: 100 }, { value: 100, paidBy: 1 }]))
        expect(result).toMatchObject({ fair: [120, 80], amount: 20, debtor: 0, creditor: 1 })
    })

    it('ignora gasto marcado como não pago', () => {
        expect(settleUp(budget(50, [{ value: 100, paidBy: 1, status: 'nao_pago' }])).total).toBe(0)
    })

    it('ninguém deve quando está equilibrado', () => {
        const result = settleUp(budget(50, [{ value: 50, paidBy: 0 }, { value: 50, paidBy: 1 }]))
        expect(result.debtor).toBeNull()
        expect(result.amount).toBe(0)
    })

    it('sem divisão configurada não há acerto', () => {
        expect(settleUp({ categories: [] })).toBeNull()
        expect(normalizeSplit({ people: ['A', ''] })).toBeNull()
        expect(normalizeSplit({ people: [' A ', 'B'], share: '70' })).toEqual({ people: ['A', 'B'], share: 70 })
    })
})
