import { describe, expect, it } from 'vitest'
import { cardSchedule, commissionExpense, staffList, staffReport, weeklyResult } from './businessExtras'

const period = {
    name: 'Dezembro',
    incomes: [
        { id: 'a', value: 50, staff: 'Bia', tip: 5, date: '2026-12-01' },
        { id: 'b', value: 30, staff: 'Bia', date: '2026-12-03' },
        { id: 'c', value: 100, staff: 'Caio', tip: 10, date: '2026-12-08' },
        { id: 'd', value: 20, date: '2026-12-08' },
        { id: 'e', value: 7 }
    ],
    expenses: [
        { id: 'x', value: 15, date: '2026-12-02' },
        { id: 'r', value: 40, date: '2026-12-02', kind: 'retirada' }
    ]
}

describe('comissão e gorjeta (RF-24)', () => {
    it('soma por profissional, calcula a comissão e deixa a gorjeta à parte', () => {
        const report = staffReport(period, { Bia: 40, Caio: 50 })
        expect(report.rows).toEqual([
            { name: 'Caio', count: 1, sold: 100, tips: 10, pct: 50, commission: 50 },
            { name: 'Bia', count: 2, sold: 80, tips: 5, pct: 40, commission: 32 }
        ])
        expect(report).toMatchObject({ commission: 82, tips: 15, noted: 0, missing: 82 })
        expect(staffList([period])).toEqual(['Bia', 'Caio'])
    })

    it('a comissão anotada como gasto sai do que falta anotar', () => {
        const report = staffReport(period, { Bia: 40, Caio: 50 })
        const expense = commissionExpense(report, 'Dezembro', '2026-12-31')
        expect(expense).toEqual({ description: 'Comissões de Dezembro (Caio 50%, Bia 40%)', value: 82, date: '2026-12-31', kind: 'comissao' })
        expect(staffReport({ ...period, expenses: [...period.expenses, expense] }, { Bia: 40, Caio: 50 }).missing).toBe(0)
    })
})

describe('cartão parcelado (RF-26)', () => {
    it('cada parcela cai 30 dias depois; a última leva os centavos; o que já caiu não aparece', () => {
        const periods = [{ incomes: [
            { value: 100, payment: 'cartao', cardInstallments: 3, date: '2026-11-10' },
            { value: 90, payment: 'cartao', cardInstallments: 1, date: '2026-12-01' },
            { value: 60, payment: 'pix', cardInstallments: 3, date: '2026-12-01' }
        ] }]
        expect(cardSchedule(periods, '2026-12-15')).toEqual({
            months: [
                { month: '2027-01', label: 'Janeiro 2027', value: 33.33, count: 1 },
                { month: '2027-02', label: 'Fevereiro 2027', value: 33.34, count: 1 }
            ],
            total: 66.67
        })
    })
})

describe('semana a semana (RF-27)', () => {
    it('de segunda a domingo, sem contar a retirada; o que não tem data fica no fim', () => {
        expect(weeklyResult(period)).toEqual([
            { key: '2026-11-30', label: '30/11 a 06/12', income: 80, expense: 15, result: 65 },
            { key: '2026-12-07', label: '07/12 a 13/12', income: 120, expense: 0, result: 120 },
            { key: 'sem-data', label: 'Sem data', income: 7, expense: 0, result: 7 }
        ])
    })
})
