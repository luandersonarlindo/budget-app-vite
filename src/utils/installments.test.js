import { describe, expect, it } from 'vitest'
import { carriesOver, carryExpense, extractInstallment, installmentLabel, normalizeInstallment, remainingAfter } from './installments'
import { planAutoMonth } from './autoMonth'

const tv = { id: 'a', description: 'TV', value: 250, date: '2026-10-05', installment: { number: 11, total: 12 }, status: 'pago' }

describe('parcelas (RF-15)', () => {
    it('passa para o mês seguinte como a próxima parcela, pendente', () => {
        const next = carryExpense(tv, 1)
        expect(next.installment).toEqual({ number: 12, total: 12 })
        expect(next.date).toBe('2026-11-05')
        expect(next.status).toBe('pendente')
        expect(next.id).not.toBe(tv.id)
    })

    it('para na última parcela, também quando pula meses', () => {
        expect(carryExpense(carryExpense(tv, 1), 1)).toBeNull()
        expect(carryExpense(tv, 2)).toBeNull()
    })

    it('conta fixa sempre passa; gasto comum não', () => {
        expect(carriesOver({ recurring: true })).toBe(true)
        expect(carriesOver({ value: 10 })).toBe(false)
        expect(carryExpense({ recurring: true, value: 90, date: '2026-01-31' }, 1).date).toBe('2026-02-28')
    })

    it('calcula o que falta depois desta parcela', () => {
        expect(remainingAfter(tv)).toBe(250)
        expect(remainingAfter({ value: 100, installment: { number: 3, total: 12 } })).toBe(900)
        expect(remainingAfter({ value: 100 })).toBe(0)
        expect(installmentLabel(tv)).toBe('11 de 12')
    })

    it('recusa parcela impossível', () => {
        expect(normalizeInstallment({ number: 13, total: 12 })).toBeNull()
        expect(normalizeInstallment({ number: 1, total: 1 })).toBeNull()
        expect(normalizeInstallment(null)).toBeNull()
        expect(normalizeInstallment({ number: '2', total: '6' })).toEqual({ number: 2, total: 6 })
    })

    it.each([
        ['geladeira 3 de 12 250', 'geladeira 250', { number: 3, total: 12 }],
        ['geladeira 3/12 250,00', 'geladeira 250,00', { number: 3, total: 12 }],
        ['parcela 2 de 10 sofá 300', 'sofá 300', { number: 2, total: 10 }]
    ])('entende "%s" no lançamento rápido', (text, rest, installment) => {
        expect(extractInstallment(text)).toEqual({ text: rest, installment })
    })

    it('não confunde valor com parcela', () => {
        expect(extractInstallment('mercado 52,30').installment).toBeNull()
        expect(extractInstallment('2 de 1 coisa 10').installment).toBeNull()
    })
})

describe('mês novo automático (RF-11) com parcelas', () => {
    const budgets = [{
        id: 'b', name: 'Outubro 2026', month: '2026-10', value: 1000,
        categories: [{ id: 'c', name: 'Essencial', expenses: [
            tv,
            { id: 'x', description: 'Mercado', value: 50, date: '2026-10-02' },
            { id: 'y', description: 'Aluguel', value: 800, date: '2026-10-10', recurring: true, status: 'pago' }
        ] }]
    }]

    it('copia contas fixas e a próxima parcela, sem os gastos comuns', () => {
        const plan = planAutoMonth(budgets, '2026-11')
        expect(plan.fixedCount).toBe(2)
        expect(plan.budget.name).toBe('Novembro 2026')
        expect(plan.budget.categories[0].expenses.map((e) => [e.description, e.installment?.number ?? null, e.status]))
            .toEqual([['TV', 12, 'pendente'], ['Aluguel', null, 'pendente']])
    })

    it('roda uma vez por mês', () => {
        expect(planAutoMonth(budgets, '2026-11')).not.toBeNull()
        expect(planAutoMonth(budgets, '2026-11')).toBeNull()
    })

    it('não cria se o mês já existe', () => {
        expect(planAutoMonth([...budgets, { id: 'n', month: '2026-11', categories: [] }], '2026-11')).toBeNull()
    })
})
