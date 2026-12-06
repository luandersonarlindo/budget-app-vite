// "Fechar o dia" no Negócio (RF-14): o total do dia por forma de pagamento, sem lançar venda por venda.
const ISO = /^\d{4}-\d{2}-\d{2}$/
export const PAYMENT_METHODS = [
    { id: 'dinheiro', label: 'Dinheiro' },
    { id: 'pix', label: 'Pix' },
    { id: 'cartao', label: 'Cartão' }
]

function daysBetween(fromISO, toISO) {
    const [y1, m1, d1] = fromISO.split('-').map(Number)
    const [y2, m2, d2] = toISO.split('-').map(Number)
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000)
}

// Quantos dias desde a última venda anotada em qualquer período; null se nunca anotou.
export function daysSinceLastSale(periods, today) {
    const dates = (periods || []).flatMap((period) => (period.incomes || []).map((income) => income.date)).filter((date) => ISO.test(date || ''))
    if (dates.length === 0) return null
    const last = dates.sort()[dates.length - 1]
    return Math.max(0, daysBetween(last, today))
}

// Três ou mais dias sem anotar: oferecer o total da semana, sem lista de atrasos.
export function shouldOfferWeek(periods, today) {
    const days = daysSinceLastSale(periods, today)
    return days !== null && days >= 3
}

// RF-60: a taxa da maquininha, guardada uma vez (em %), vira um gasto ao fechar o dia.
// RF-59: o "Gastei hoje" do negócio entra como um gasto só.
export function closeDayExpenses({ cardSales = 0, cardFee = 0, spentToday = 0 }, today, scope = 'dia') {
    const expenses = []
    const fee = Math.round((Number(cardSales) || 0) * (Number(cardFee) || 0)) / 100
    if (fee > 0) {
        const pct = String(Number(cardFee)).replace('.', ',')
        expenses.push({ description: `Taxa da maquininha (${pct}% do cartão ${scope === 'semana' ? 'na semana' : 'no dia'})`, value: fee, date: today, kind: 'taxa' })
    }
    if (Number(spentToday) > 0) {
        expenses.push({ description: scope === 'semana' ? 'Gastos da semana' : 'Gastos do dia', value: Math.round(Number(spentToday) * 100) / 100, date: today })
    }
    return expenses
}

export function parseFee(text) {
    const value = Number(String(text || '').replace('%', '').replace(',', '.').trim())
    return Number.isFinite(value) && value >= 0 && value < 30 ? Math.round(value * 100) / 100 : null
}

// values: { dinheiro: 120, pix: 80, cartao: 0 } -> uma receita por forma com valor.
export function closeDayIncomes(values, today, scope = 'dia') {
    const label = scope === 'semana' ? 'Vendas da semana' : 'Vendas do dia'
    return PAYMENT_METHODS
        .filter((method) => Number(values?.[method.id]) > 0)
        .map((method) => ({
            description: `${label} (${method.label})`,
            value: Math.round(Number(values[method.id]) * 100) / 100,
            date: today,
            status: 'recebido',
            payment: method.id
        }))
}
