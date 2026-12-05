import { describe, expect, it } from 'vitest'
import { periodTotals, profitGaps, topGroups } from './businessMath'
import { listReceivables, paidPart, receivePart, remainingOf, sumRemaining, whatsappChargeLink } from './receivables'
import { parseBusinessPhrase } from './quickEntry'
import { closeDayExpenses, parseFee } from './closeDay'
import { buildAnnualReport } from './annualReport'
import { businessWeekSummary } from './weekSummary'

const period = {
    id: 'p', name: 'Dezembro',
    incomes: [
        { id: 'a', description: 'Bolos', value: 300, date: '2026-12-02', status: 'recebido', payment: 'cartao' },
        { id: 'b', description: 'Encomenda', value: 200, date: '2026-12-03', status: 'a_receber', customer: 'Joana', payments: [{ date: '2026-12-03', value: 50 }] }
    ],
    expenses: [
        { id: 'x', description: 'Farinha', value: 120, date: '2026-12-02' },
        { id: 'y', description: 'Retirei para casa', value: 150, date: '2026-12-04', kind: 'retirada' }
    ]
}

describe('lucro de verdade (RF-59)', () => {
    it('a retirada para casa não é gasto; mostra quanto ficou no negócio', () => {
        expect(periodTotals(period)).toMatchObject({ income: 500, expense: 120, withdrawn: 150, result: 380, kept: 230, receivable: 150, received: 350 })
    })

    it('lista o que falta para o lucro ser real', () => {
        const gaps = profitGaps(period)
        expect(gaps.some((g) => g.includes('fiado'))).toBe(true)
        expect(gaps.some((g) => g.includes('maquininha'))).toBe(true)
        expect(gaps.some((g) => g.includes('Retirei para casa'))).toBe(false)
        expect(profitGaps(period, { cardFee: 3 }).some((g) => g.includes('maquininha'))).toBe(false)
        expect(profitGaps({ incomes: [], expenses: [] })).toEqual([])
    })

    it('"retirei 200 pra casa" vira retirada', () => {
        expect(parseBusinessPhrase('retirei 200 pra casa')).toMatchObject({ kind: 'retirada', value: 200, description: 'Retirei para casa' })
        expect(parseBusinessPhrase('tirei 150,50 do caixa pra mim')).toMatchObject({ kind: 'retirada', value: 150.5 })
        expect(parseBusinessPhrase('paguei 120 de gás').kind).toBe('gasto')
    })

    it('o relatório do ano e o resumo da semana não contam a retirada como gasto', () => {
        const report = buildAnnualReport([period], 2026)
        expect(report.totals.despesas).toBe(120)
        expect(report.totals.recebido).toBe(350)
        expect(businessWeekSummary([period], '2026-12-04')).toContain('gastei R$')
        expect(businessWeekSummary([period], '2026-12-04').replace(/\s/g, ' ')).toContain('Falta receber R$ 150,00')
    })
})

describe('fiado pago em partes (RF-61)', () => {
    const fiado = period.incomes[1]

    it('soma as partes e cobra só o que falta', () => {
        expect(paidPart(fiado)).toBe(50)
        expect(remainingOf(fiado)).toBe(150)
        expect(sumRemaining(listReceivables([period]))).toBe(150)
        expect(decodeURIComponent(whatsappChargeLink(fiado)).replace(/\s/g, ' ')).toContain('R$ 150,00')
    })

    it('recebeu uma parte; quitou, passa a recebido; não passa do que falta', () => {
        expect(receivePart(fiado, 100, '2026-12-05')).toEqual({ payments: [...fiado.payments, { date: '2026-12-05', value: 100 }], status: 'a_receber' })
        expect(receivePart(fiado, 500, '2026-12-05')).toMatchObject({ status: 'recebido', payments: [...fiado.payments, { date: '2026-12-05', value: 150 }] })
        expect(receivePart(fiado, 0, '2026-12-05')).toBeNull()
    })

    it('venda recebida conta inteira; fiado antigo sem partes, nada recebido', () => {
        expect(paidPart(period.incomes[0])).toBe(300)
        expect(remainingOf(period.incomes[0])).toBe(0)
        expect(paidPart({ value: 80, status: 'a_receber' })).toBe(0)
    })
})

describe('taxa da maquininha e gasto do dia (RF-60, RF-59)', () => {
    it('lança a taxa como gasto e o gasto do dia', () => {
        expect(closeDayExpenses({ cardSales: 200, cardFee: 3.5, spentToday: 40 }, '2026-12-05')).toEqual([
            { description: 'Taxa da maquininha (3,5% do cartão no dia)', value: 7, date: '2026-12-05', kind: 'taxa' },
            { description: 'Gastos do dia', value: 40, date: '2026-12-05' }
        ])
        expect(closeDayExpenses({ cardSales: 200, cardFee: 0 }, '2026-12-05')).toEqual([])
    })

    it('lê a taxa com vírgula ou ponto e recusa absurdos', () => {
        expect(parseFee('3,5')).toBe(3.5)
        expect(parseFee('4.99%')).toBe(4.99)
        expect(parseFee('50')).toBeNull()
        expect(parseFee('abc')).toBeNull()
    })
})

describe('de onde vem e para onde vai (no lugar do Pareto)', () => {
    it('junta pela descrição, ordena e mostra a parte de cada um', () => {
        const result = topGroups([
            { description: 'Marmita', value: 60 }, { description: ' marmita ', value: 40 },
            { description: 'Bolo', value: 50 }, { description: 'Suco', value: 30 }, { description: 'Pão', value: 20 }
        ], 2)
        expect(result.top).toEqual([{ name: 'Marmita', total: 100, share: 50 }, { name: 'Bolo', total: 50, share: 25 }])
        expect(result).toMatchObject({ rest: 50, others: 2 })
    })
})
