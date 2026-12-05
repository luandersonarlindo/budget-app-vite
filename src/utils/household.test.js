import { describe, expect, it } from 'vitest'
import { dailyAllowance, giveBack, lentExpense, lentSummary, listLent, nextPayDate, normalizeSources, sourcesTotal } from './household'

describe('o que entrou (RF-10)', () => {
    it('soma as fontes e ignora linhas vazias', () => {
        expect(sourcesTotal([{ label: 'Salário', value: 1412 }, { label: 'Bico', value: '300.5' }, { label: '', value: 50 }, { label: 'Nada', value: 0 }])).toBe(1712.5)
        expect(normalizeSources([{ label: '  Bolsa Família ', value: 600 }])).toEqual([{ id: undefined, label: 'Bolsa Família', value: 600 }])
    })
})

describe('quanto dá para gastar por dia (RF-16)', () => {
    it('o próximo pagamento: este mês, o seguinte, a virada do ano e o dia 31', () => {
        expect(nextPayDate('2026-12-05', 10)).toBe('2026-12-10')
        expect(nextPayDate('2026-12-10', 10)).toBe('2027-01-10')
        expect(nextPayDate('2026-12-05', null)).toBe('2027-01-01')
        expect(nextPayDate('2027-02-05', 31)).toBe('2027-02-28')
    })

    it('divide o que sobra pelos dias até o pagamento, contando hoje', () => {
        expect(dailyAllowance({ available: 500, todayISO: '2026-12-05', payDay: 10 })).toEqual({ perDay: 100, days: 5, until: '2026-12-10', over: false })
        expect(dailyAllowance({ available: 1602, todayISO: '2026-12-05', payDay: 10 }).perDay).toBe(320.4)
        expect(dailyAllowance({ available: 100, todayISO: '2026-12-31', payDay: null }).days).toBe(1)
        expect(dailyAllowance({ available: -20, todayISO: '2026-12-05', payDay: 10 })).toMatchObject({ perDay: 0, over: true })
    })
})

describe('ajudei / emprestei (RF-18)', () => {
    it('o gasto vale o que não voltou', () => {
        const expense = lentExpense({ person: ' João ', value: 100, kind: 'emprestimo', date: '2026-12-05' })
        expect(expense).toMatchObject({ description: 'Emprestei para João', value: 100, status: 'pago', lent: { person: 'João', kind: 'emprestimo', given: 100, back: 0 } })
        const partly = { ...expense, ...giveBack(expense, 40) }
        expect(partly).toMatchObject({ value: 60, lent: { back: 40 } })
        expect(giveBack(partly, 500)).toEqual({ lent: { ...partly.lent, back: 100 }, value: 0 })
        expect(lentExpense({ person: 'mãe', value: 50, kind: 'ajuda' }).description).toBe('Ajudei mãe')
    })

    it('resume o mês e o que ainda não voltou, de qualquer mês', () => {
        const budgets = [
            { id: 'n', month: '2026-11', categories: [{ id: 'c', expenses: [{ id: 'a', date: '2026-11-03', value: 70, lent: { kind: 'emprestimo', given: 100, back: 30 } }] }] },
            { id: 'd', month: '2026-12', categories: [{ id: 'c', expenses: [{ id: 'b', date: '2026-12-02', value: 50, lent: { kind: 'ajuda', given: 50, back: 0 } }, { id: 'x', value: 9 }] }] }
        ]
        const items = listLent(budgets)
        expect(items.map((item) => item.expense.id)).toEqual(['b', 'a'])
        expect(lentSummary(items, '2026-12')).toMatchObject({ given: 50, back: 0, waitingTotal: 70 })
        expect(lentSummary(items, '2026-12').waiting.map((item) => item.expense.id)).toEqual(['a'])
    })
})
