// Lucro de verdade no Negócio (RF-59, simulação 6 da série 2: os 16 donos duvidaram do lucro).
// "Retirei para casa" não é gasto do negócio: sai do caixa, mas não diminui o lucro.
import { isReceivable, paidPart, sumRemaining } from './receivables'
import { formatCurrency } from './formatters'

export const isWithdrawal = (expense) => expense?.kind === 'retirada'
const sum = (items) => Math.round((items || []).reduce((acc, item) => acc + (Number(item.value) || 0), 0) * 100) / 100

export function businessExpenses(expenses) {
    return (expenses || []).filter((expense) => !isWithdrawal(expense))
}

export function withdrawals(expenses) {
    return (expenses || []).filter(isWithdrawal)
}

export function periodTotals(period) {
    const income = sum(period?.incomes)
    const expense = sum(businessExpenses(period?.expenses))
    const withdrawn = sum(withdrawals(period?.expenses))
    const result = Math.round((income - expense) * 100) / 100
    return {
        income,
        expense,
        withdrawn,
        result,
        margin: income > 0 ? (result / income) * 100 : 0,
        receivable: sumRemaining((period?.incomes || []).filter(isReceivable)),
        received: Math.round((period?.incomes || []).reduce((acc, item) => acc + paidPart(item), 0) * 100) / 100,
        kept: Math.round((result - withdrawn) * 100) / 100
    }
}

// "O que falta para o lucro ser real": o que costuma deixar o número bonito demais.
export function profitGaps(period, settings = {}) {
    const totals = periodTotals(period)
    const gaps = []
    if (totals.income === 0) return gaps
    if (totals.receivable > 0) gaps.push(`${formatCurrency(totals.receivable)} ainda é fiado: só vira dinheiro quando receber.`)
    if (businessExpenses(period?.expenses).length === 0) gaps.push('Nenhum gasto anotado. Ingrediente, gás, embalagem, transporte e a conta de luz da produção também contam.')
    const card = (period?.incomes || []).some((income) => income.payment === 'cartao')
    const feeNoted = (period?.expenses || []).some((expense) => expense.kind === 'taxa')
    if (card && !feeNoted && !(Number(settings.cardFee) > 0)) gaps.push('Teve venda no cartão: a taxa da maquininha sai do lucro. Coloque a taxa em "Fechar o dia".')
    if (totals.withdrawn === 0) gaps.push('Tirou dinheiro do caixa para casa? Anote como "Retirei para casa": não é gasto, mas mostra quanto ficou no negócio.')
    return gaps
}

// "De onde vem / para onde vai mais dinheiro": no lugar dos gráficos de Pareto (docs/analise-essencia.md).
// Junta pela descrição, do maior para o menor, com a parte de cada um no total.
export function topGroups(items, limit = 5) {
    const groups = new Map()
    ;(items || []).forEach((item) => {
        const key = String(item.description || '').trim().toLowerCase()
        if (!key) return
        const group = groups.get(key) || { name: key.charAt(0).toUpperCase() + key.slice(1), total: 0 }
        group.total = Math.round((group.total + (Number(item.value) || 0)) * 100) / 100
        groups.set(key, group)
    })
    const list = [...groups.values()].sort((a, b) => b.total - a.total)
    const total = list.reduce((acc, group) => acc + group.total, 0)
    const top = list.slice(0, limit).map((group) => ({ ...group, share: total > 0 ? Math.round((group.total / total) * 100) : 0 }))
    const rest = Math.round(list.slice(limit).reduce((acc, group) => acc + group.total, 0) * 100) / 100
    return { top, rest, others: Math.max(0, list.length - limit) }
}
