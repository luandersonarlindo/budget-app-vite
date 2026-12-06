import { beforeEach, describe, expect, it } from 'vitest'
import { canStartDemo, demoData, inDemo, leaveDemo, startDemo } from './demo'

describe('testar com um exemplo (RF-07)', () => {
    beforeEach(() => localStorage.clear())

    it('abre num aparelho vazio, com um mês e um negócio de exemplo', () => {
        expect(startDemo(new Date(2026, 11, 5))).toBe(true)
        expect(inDemo()).toBe(true)
        const budgets = JSON.parse(localStorage.getItem('budgets'))
        expect(budgets[0].month).toBe('2026-12')
        expect(budgets[0].categories.flatMap((c) => c.expenses).length).toBeGreaterThan(5)
        expect(JSON.parse(localStorage.getItem('businessPeriods'))[0].incomes.some((i) => i.status === 'a_receber')).toBe(true)
    })

    it('não abre onde já há lançamentos ou uma conta dona do aparelho', () => {
        localStorage.setItem('budgets', JSON.stringify([{ id: 'meu' }]))
        expect(canStartDemo()).toBe(false)
        expect(startDemo()).toBe(false)
        expect(JSON.parse(localStorage.getItem('budgets'))).toEqual([{ id: 'meu' }])
        localStorage.clear()
        localStorage.setItem('dataOwner', 'u1')
        expect(startDemo()).toBe(false)
    })

    it('ao sair, apaga tudo o que o exemplo criou', () => {
        startDemo()
        localStorage.setItem('letraTamanho', 'grande')
        expect(leaveDemo()).toBe(true)
        expect(localStorage.getItem('budgets')).toBeNull()
        expect(localStorage.getItem('businessPeriods')).toBeNull()
        expect(inDemo()).toBe(false)
        expect(localStorage.getItem('letraTamanho')).toBe('grande')
    })

    it('fora do exemplo, sair não apaga nada', () => {
        localStorage.setItem('budgets', JSON.stringify([{ id: 'meu' }]))
        expect(leaveDemo()).toBe(false)
        expect(localStorage.getItem('budgets')).not.toBeNull()
    })

    it('a sobra do exemplo é positiva e coerente', () => {
        const [budget] = demoData(new Date(2026, 11, 5)).budgets
        const spent = budget.categories.flatMap((c) => c.expenses).reduce((a, e) => a + e.value, 0)
        expect(spent).toBeLessThan(budget.value)
    })
})
