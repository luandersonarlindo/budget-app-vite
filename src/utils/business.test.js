import { describe, expect, it } from 'vitest'
import { closeDayIncomes, daysSinceLastSale, shouldOfferWeek } from './closeDay'
import { listTags, profitByProduct } from './products'
import { isReceivable, listReceivables, sumValues, whatsappChargeLink } from './receivables'
import { annualReportRows, availableYears, buildAnnualReport } from './annualReport'

describe('fechar o dia (RF-14)', () => {
    const periods = [{ incomes: [{ date: '2026-11-20' }, { date: '2026-11-23' }, { date: null }] }, { incomes: [] }]

    it('conta os dias desde a última venda', () => {
        expect(daysSinceLastSale(periods, '2026-11-27')).toBe(4)
        expect(daysSinceLastSale([], '2026-11-27')).toBeNull()
        expect(daysSinceLastSale([{ incomes: [{ date: '2026-12-30' }] }], '2027-01-02')).toBe(3)
    })

    it('oferece o total da semana só depois de 3 dias sem anotar', () => {
        expect(shouldOfferWeek(periods, '2026-11-27')).toBe(true)
        expect(shouldOfferWeek(periods, '2026-11-25')).toBe(false)
        expect(shouldOfferWeek([], '2026-11-27')).toBe(false)
    })

    it('cria uma venda por forma de pagamento com valor', () => {
        expect(closeDayIncomes({ dinheiro: 120.5, pix: 80, cartao: 0 }, '2026-11-27')).toEqual([
            { description: 'Vendas do dia (Dinheiro)', value: 120.5, date: '2026-11-27', status: 'recebido', payment: 'dinheiro' },
            { description: 'Vendas do dia (Pix)', value: 80, date: '2026-11-27', status: 'recebido', payment: 'pix' }
        ])
        expect(closeDayIncomes({ cartao: 10 }, '2026-11-27', 'semana')[0].description).toBe('Vendas da semana (Cartão)')
        expect(closeDayIncomes({}, '2026-11-27')).toEqual([])
    })
})

describe('lucro por produto (RF-23)', () => {
    const period = {
        incomes: [
            { description: '3 marmitas', value: 54, tag: 'Marmita', cost: 24 },
            { description: 'Marmita', value: 18, tag: 'marmita ' },
            { description: 'Bolo de pote', value: 30 }
        ],
        expenses: [
            { description: 'Embalagens', value: 6, tag: 'Marmita' },
            { description: 'Gás', value: 120 },
            { description: 'X', value: 5, tag: 'Inexistente' }
        ]
    }

    it('junta pela etiqueta (sem diferenciar maiúscula) e soma o custo da venda e dos gastos marcados', () => {
        const rows = profitByProduct(period)
        expect(rows.map((r) => [r.name, r.sold, r.cost, r.profit, r.hasCost, r.count])).toEqual([
            ['Marmita', 72, 30, 42, true, 2],
            ['Bolo de pote', 30, 0, 30, false, 1]
        ])
        expect(Math.round(rows[0].margin)).toBe(58)
    })

    it('sugere as etiquetas já usadas, sem repetir', () => {
        expect(listTags([period, { incomes: [{ tag: 'bolo' }], expenses: [] }])).toEqual(['Bolo', 'Inexistente', 'Marmita'])
    })
})

describe('fiado', () => {
    const periods = [
        { id: 'p1', name: 'Out', incomes: [{ id: 'a', value: 20, status: 'a_receber', date: '2026-10-30' }, { id: 'b', value: 99 }] },
        { id: 'p2', name: 'Nov', incomes: [{ id: 'c', value: 10, status: 'a_receber', date: '2026-10-01' }] }
    ]

    it('lista o fiado de todos os períodos, do mais antigo ao mais novo', () => {
        const list = listReceivables(periods)
        expect(list.map((i) => [i.id, i.periodName])).toEqual([['c', 'Nov'], ['a', 'Out']])
        expect(sumValues(list)).toBe(30)
        expect(isReceivable({ status: undefined })).toBe(false)
    })

    it('monta o link do WhatsApp com DDI 55 e a mensagem', () => {
        const link = whatsappChargeLink({ customer: 'Joana', phone: '(81) 99999-1234', value: 54, description: 'marmitas', date: '2026-11-20' })
        expect(link.startsWith('https://wa.me/5581999991234?text=')).toBe(true)
        expect(decodeURIComponent(link.split('text=')[1])).toMatch(/^Oi, Joana! .*R\$\s54,00 referente a marmitas do dia 20\/11\/2026/)
    })
})

describe('relatório do ano (DASN-SIMEI)', () => {
    const periods = [{
        incomes: [
            { value: 100, date: '2026-01-10' },
            { value: 50, date: '2026-01-15', status: 'a_receber' },
            { value: 70, date: '2025-12-31' },
            { value: 5 }
        ],
        expenses: [{ value: 30, date: '2026-01-20' }]
    }]

    it('soma pela data de cada lançamento e separa o fiado do recebido', () => {
        const report = buildAnnualReport(periods, 2026)
        expect(report.months[0]).toMatchObject({ vendido: 150, recebido: 100, despesas: 30 })
        expect(report.totals).toEqual({ vendido: 150, recebido: 100, despesas: 30, resultado: 120 })
        expect(report.undated).toBe(1)
        expect(availableYears(periods)).toEqual([2026, 2025])
        expect(annualReportRows(report).at(-1)).toEqual(['Total do ano', '150,00', '100,00', '30,00', '120,00'])
    })
})
