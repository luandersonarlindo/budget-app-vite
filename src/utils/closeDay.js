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
