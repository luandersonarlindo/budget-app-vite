// Negócio, itens que ficaram para depois (2026-12-05):
// RF-24 (comissão por profissional, gorjeta fora do resultado), RF-26 (venda parcelada no cartão: quanto cai
// em cada mês) e RF-27 (resultado semana a semana).
import { businessExpenses } from './businessMath'
import { monthLabel } from './months'

const round = (n) => Math.round(Number(n || 0) * 100) / 100
const ISO = /^\d{4}-\d{2}-\d{2}$/

// ---- RF-24 ----
// income.staff: quem atendeu; income.tip: gorjeta, que é da pessoa e não entra nas vendas.
// settings.commissions: { [nome]: % }.
export function staffList(periods) {
    const names = new Set()
    ;(periods || []).forEach((period) => (period.incomes || []).forEach((income) => { if (income.staff) names.add(income.staff) }))
    return [...names].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

export function staffReport(period, commissions = {}) {
    const rows = new Map()
    ;(period?.incomes || []).forEach((income) => {
        const name = String(income.staff || '').trim()
        if (!name) return
        const row = rows.get(name) || { name, count: 0, sold: 0, tips: 0 }
        row.count += 1
        row.sold = round(row.sold + Number(income.value || 0))
        row.tips = round(row.tips + Number(income.tip || 0))
        rows.set(name, row)
    })
    const list = [...rows.values()].map((row) => {
        const pct = Number(commissions?.[row.name]) || 0
        return { ...row, pct, commission: round(row.sold * pct / 100) }
    }).sort((a, b) => b.sold - a.sold)
    const paid = round(businessExpenses(period?.expenses).filter((expense) => expense.kind === 'comissao').reduce((sum, expense) => sum + Number(expense.value || 0), 0))
    const commission = round(list.reduce((sum, row) => sum + row.commission, 0))
    return { rows: list, commission, tips: round(list.reduce((sum, row) => sum + row.tips, 0)), noted: paid, missing: round(Math.max(0, commission - paid)) }
}

export function commissionExpense(report, periodName, today) {
    return {
        description: `Comissões de ${periodName} (${report.rows.filter((row) => row.commission > 0).map((row) => `${row.name} ${row.pct}%`).join(', ')})`,
        value: report.missing,
        date: today,
        kind: 'comissao'
    }
}

// ---- RF-26 ----
// income.payment === 'cartao' e income.cardInstallments = N (2 a 12): cada parcela cai 30 dias depois da anterior.
function addDays(isoDate, days) {
    const [y, m, d] = isoDate.split('-').map(Number)
    const date = new Date(Date.UTC(y, m - 1, d + days))
    return date.toISOString().slice(0, 10)
}

export function cardSchedule(periods, today) {
    const months = new Map()
    ;(periods || []).forEach((period) => (period.incomes || []).forEach((income) => {
        const n = Number(income.cardInstallments) || 0
        if (income.payment !== 'cartao' || n < 2 || !ISO.test(income.date || '')) return
        const part = round(Number(income.value || 0) / n)
        for (let i = 1; i <= n; i += 1) {
            const day = addDays(income.date, 30 * i)
            if (day < today) continue
            const key = day.slice(0, 7)
            const value = i === n ? round(Number(income.value || 0) - part * (n - 1)) : part
            const row = months.get(key) || { month: key, label: monthLabel(key), value: 0, count: 0 }
            row.value = round(row.value + value)
            row.count += 1
            months.set(key, row)
        }
    }))
    const list = [...months.values()].sort((a, b) => a.month.localeCompare(b.month))
    return { months: list, total: round(list.reduce((sum, row) => sum + row.value, 0)) }
}

// ---- RF-27 ----
// Semana de segunda a domingo. O que não tem data fica numa linha à parte.
function weekStart(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number)
    const date = new Date(Date.UTC(y, m - 1, d))
    const back = (date.getUTCDay() + 6) % 7
    return addDays(isoDate, -back)
}

const short = (isoDate) => `${isoDate.slice(8, 10)}/${isoDate.slice(5, 7)}`

export function weeklyResult(period) {
    const weeks = new Map()
    const get = (date) => {
        const key = ISO.test(date || '') ? weekStart(date) : 'sem-data'
        if (!weeks.has(key)) weeks.set(key, { key, label: key === 'sem-data' ? 'Sem data' : `${short(key)} a ${short(addDays(key, 6))}`, income: 0, expense: 0 })
        return weeks.get(key)
    }
    ;(period?.incomes || []).forEach((income) => { const row = get(income.date); row.income = round(row.income + Number(income.value || 0)) })
    businessExpenses(period?.expenses).forEach((expense) => { const row = get(expense.date); row.expense = round(row.expense + Number(expense.value || 0)) })
    return [...weeks.values()]
        .map((row) => ({ ...row, result: round(row.income - row.expense) }))
        .sort((a, b) => (a.key === 'sem-data' ? 1 : b.key === 'sem-data' ? -1 : a.key.localeCompare(b.key)))
}
