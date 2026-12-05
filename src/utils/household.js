// Dinheiro de casa, itens que ficaram para depois (2026-12-05):
// RF-10 (o que entrou, somado por fonte), RF-16 (quanto dá para gastar por dia) e RF-18 (ajudei / emprestei).
import { budgetMonth } from './months'

const round = (value) => Math.round(Number(value || 0) * 100) / 100

// ---- RF-10: fontes do que entrou no mês ----
export const SOURCE_SUGGESTIONS = ['Salário', 'Bico', 'Bolsa Família', 'Aposentadoria', 'Pensão', 'Vendas']

export function normalizeSources(list) {
    return (list || [])
        .map((source) => ({ id: source.id, label: String(source.label || '').trim().slice(0, 60), value: round(source.value) }))
        .filter((source) => source.label && source.value > 0)
}

export function sourcesTotal(list) {
    return round(normalizeSources(list).reduce((sum, source) => sum + source.value, 0))
}

// ---- RF-16: quanto dá para gastar por dia até o próximo pagamento ----
const iso = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

// O próximo dia de pagamento depois de hoje. Sem dia escolhido: o dia 1º do mês seguinte.
// Dia 31 num mês de 30 dias vira o último dia do mês.
export function nextPayDate(todayISO, payDay) {
    const [y, m, d] = todayISO.split('-').map(Number)
    if (!payDay) return iso(new Date(y, m, 1))
    const inMonth = (year, month) => new Date(year, month - 1, Math.min(payDay, new Date(year, month, 0).getDate()))
    const thisMonth = inMonth(y, m)
    return iso(thisMonth.getDate() > d ? thisMonth : inMonth(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1))
}

export function daysUntil(fromISO, toISO) {
    const [a, b] = [fromISO, toISO].map((value) => { const [y, m, d] = value.split('-').map(Number); return Date.UTC(y, m - 1, d) })
    return Math.round((b - a) / 86400000)
}

// available: o que sobra depois de pagar o que falta. Hoje conta como um dos dias.
export function dailyAllowance({ available, todayISO, payDay }) {
    const until = nextPayDate(todayISO, payDay)
    const days = Math.max(1, daysUntil(todayISO, until))
    return { perDay: available > 0 ? Math.floor((available / days) * 100 + 1e-6) / 100 : 0, days, until, over: available <= 0 }
}

export function isCurrentMonth(budget, todayISO) {
    return budgetMonth(budget) === todayISO.slice(0, 7)
}

// ---- RF-18: ajudei / emprestei, sem "Cobrar" ----
// É um gasto do mês com { lent: { person, kind: 'ajuda' | 'emprestimo', given, back } }.
// O valor do gasto é o que não voltou: assim a sobra fica certa em todas as telas.
export function lentExpense({ person, value, kind, date }) {
    const name = String(person || '').trim().slice(0, 60)
    return {
        description: kind === 'emprestimo' ? `Emprestei para ${name}` : `Ajudei ${name}`,
        value: round(value),
        date,
        status: 'pago',
        lent: { person: name, kind: kind === 'emprestimo' ? 'emprestimo' : 'ajuda', given: round(value), back: 0 }
    }
}

export function giveBack(expense, amount) {
    const lent = expense.lent
    const back = round(Math.min(lent.given, round(lent.back) + round(amount)))
    return { lent: { ...lent, back }, value: round(lent.given - back) }
}

// Todos os lançamentos de ajuda e empréstimo, com o mês e o tipo onde estão.
export function listLent(budgets) {
    const out = []
    ;(budgets || []).forEach((budget) => (budget.categories || []).forEach((category) => (category.expenses || []).forEach((expense) => {
        if (expense.lent) out.push({ budgetId: budget.id, month: budgetMonth(budget), categoryId: category.id, expense })
    })))
    return out.sort((a, b) => String(b.expense.date || '').localeCompare(String(a.expense.date || '')))
}

export function lentSummary(items, month) {
    const inMonth = items.filter((item) => item.month === month)
    const given = round(inMonth.reduce((sum, item) => sum + Number(item.expense.lent.given || 0), 0))
    const back = round(inMonth.reduce((sum, item) => sum + Number(item.expense.lent.back || 0), 0))
    const waiting = items.filter((item) => item.expense.lent.kind === 'emprestimo' && item.expense.lent.back < item.expense.lent.given)
    return { given, back, waiting, waitingTotal: round(waiting.reduce((sum, item) => sum + item.expense.lent.given - item.expense.lent.back, 0)) }
}
