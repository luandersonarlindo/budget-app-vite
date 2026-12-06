import { paidPart } from './receivables'
import { isWithdrawal } from './businessMath'

export const MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

const valueOf = (item) => Number(item.value) || 0

// Anos que aparecem nas datas dos lançamentos, do mais recente ao mais antigo.
export function availableYears(periods) {
    const years = new Set()
    ;(periods || []).forEach((period) => {
        ;[...(period.incomes || []), ...(period.expenses || [])].forEach((item) => {
            if (item.date) years.add(Number(item.date.slice(0, 4)))
        })
    })
    return [...years].sort((a, b) => b - a)
}

// Soma por mês usando a DATA de cada lançamento (não o nome do período),
// para a declaração anual do MEI (DASN-SIMEI).
// - vendido: todas as receitas do mês (inclui fiado)
// - recebido: só o que já entrou (sem fiado em aberto)
export function buildAnnualReport(periods, year) {
    const months = MONTH_NAMES.map((name, index) => ({ month: index + 1, name, vendido: 0, recebido: 0, despesas: 0 }))
    let undated = 0
    const prefix = `${year}-`

    ;(periods || []).forEach((period) => {
        ;(period.incomes || []).forEach((income) => {
            if (!income.date) { undated += 1; return }
            if (!income.date.startsWith(prefix)) return
            const row = months[Number(income.date.slice(5, 7)) - 1]
            row.vendido += valueOf(income)
            row.recebido += paidPart(income)
        })
        ;(period.expenses || []).forEach((expense) => {
            if (!expense.date) { undated += 1; return }
            if (!expense.date.startsWith(prefix)) return
            // Retirada para casa (RF-59) não é gasto do negócio.
            if (isWithdrawal(expense)) return
            months[Number(expense.date.slice(5, 7)) - 1].despesas += valueOf(expense)
        })
    })

    const totals = months.reduce(
        (acc, row) => ({
            vendido: acc.vendido + row.vendido,
            recebido: acc.recebido + row.recebido,
            despesas: acc.despesas + row.despesas
        }),
        { vendido: 0, recebido: 0, despesas: 0 }
    )

    return { year, months, totals: { ...totals, resultado: totals.vendido - totals.despesas }, undated }
}

export function annualReportRows(report) {
    const money = (n) => n.toFixed(2).replace('.', ',')
    return [
        ['mes', 'vendido', 'recebido', 'despesas', 'resultado'],
        ...report.months.map((row) => [row.name, money(row.vendido), money(row.recebido), money(row.despesas), money(row.vendido - row.despesas)]),
        ['Total do ano', money(report.totals.vendido), money(report.totals.recebido), money(report.totals.despesas), money(report.totals.resultado)]
    ]
}
