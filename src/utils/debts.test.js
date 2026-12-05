import { describe, expect, it } from 'vitest'
import { debtPlan, payOrder, simulate } from './debts'

const card = { id: 'cartao', name: 'Cartão', balance: 1000, rate: 12, payment: 200 }
const carne = { id: 'carne', name: 'Carnê', balance: 600, rate: 3, payment: 100 }

describe('dívidas (RF-63)', () => {
    it('paga primeiro a de juros mais alto; no empate, a menor', () => {
        expect(payOrder([carne, card]).map((d) => d.id)).toEqual(['cartao', 'carne'])
        expect(payOrder([{ id: 'a', balance: 900, rate: 5 }, { id: 'b', balance: 100, rate: 5 }, { id: 'z', balance: 0, rate: 99 }]).map((d) => d.id)).toEqual(['b', 'a'])
    })

    it('sem juros, acaba no mês exato', () => {
        expect(simulate([{ id: 'x', balance: 300, rate: 0, payment: 100 }]).x).toEqual({ months: 3, interest: 0 })
    })

    it('quando uma acaba, o que pagava nela vai para a próxima', () => {
        const withPlan = simulate([card, carne])
        const alone = simulate([card, carne], { rollover: false })
        // O carnê acaba no mês 7; os R$ 100 dele vão para o cartão, que acaba no mês 8 em vez do 9.
        expect(withPlan.carne.months).toBe(7)
        expect(alone.cartao.months).toBe(9)
        expect(withPlan.cartao.months).toBe(8)
    })

    it('avisa quando os juros do mês passam do que a pessoa paga', () => {
        const plan = debtPlan([{ id: 'agiota', name: 'Agiota', balance: 1000, rate: 20, payment: 150 }], '2026-12-05')
        expect(plan.items[0]).toMatchObject({ never: true, monthlyInterest: 200, months: null })
        expect(plan.allEnds).toBeNull()
        const together = debtPlan([{ id: 'agiota', balance: 300, rate: 15, payment: 40 }, card], '2026-12-05')
        expect(together.items[0]).toMatchObject({ never: false, growing: true })
    })

    it('diz o mês em que cada uma acaba e quanto adianta seguir a ordem', () => {
        const plan = debtPlan([carne, card], '2026-12-05')
        expect(plan.items.map((item) => [item.position, item.debt.id])).toEqual([[1, 'cartao'], [2, 'carne']])
        expect(plan.total).toBe(1600)
        expect(plan.monthly).toBe(300)
        expect(plan.items[0].ends).toBe('2027-07')
        expect(plan.allEnds).toBe('2027-07')
        expect(plan.savedMonths).toBe(1)
    })
})
