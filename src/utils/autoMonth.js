// Mês novo automático (RF-11): na simulação 7, ninguém copiou o mês no dia 1º.
// No primeiro acesso de um mês sem orçamento, copia as contas fixas do último mês que tinha alguma.
import { budgetMonth, monthKey, monthLabel } from './months'
import { newId } from './id'
import { carriesOver, carryExpense } from './installments'

const DONE_KEY = 'autoMonthDone'

// Contas fixas ou parcelas que ainda não terminaram (RF-15).
function hasRecurring(budget) {
    return (budget?.categories || []).some((category) => (category.expenses || []).some(carriesOver))
}

function monthsBetween(from, to) {
    const [fy, fm] = from.split('-').map(Number)
    const [ty, tm] = to.split('-').map(Number)
    return (ty - fy) * 12 + (tm - fm)
}

function alreadyDone(month) {
    try {
        return localStorage.getItem(DONE_KEY) === month
    } catch {
        return true
    }
}

function markDone(month) {
    try {
        localStorage.setItem(DONE_KEY, month)
    } catch {
        // sem armazenamento: não cria nada para não repetir a cada visita
    }
}

// Devolve { budget, fixedCount } com o mês novo, ou null se não há nada a fazer.
// Só roda uma vez por mês: se a pessoa apagar o mês criado, ele não volta sozinho.
export function planAutoMonth(budgets, now = monthKey()) {
    if (alreadyDone(now)) return null
    if (budgets.some((budget) => budgetMonth(budget) === now)) {
        markDone(now)
        return null
    }

    const source = budgets
        .map((budget) => ({ budget, month: budgetMonth(budget) }))
        .filter(({ budget, month }) => month && month < now && hasRecurring(budget))
        .sort((a, b) => b.month.localeCompare(a.month))[0]
    if (!source) return null

    const shift = monthsBetween(source.month, now)
    let fixedCount = 0
    const budget = {
        ...source.budget,
        id: newId(),
        name: monthLabel(now),
        month: now,
        categories: (source.budget.categories || []).map((category) => ({
            ...category,
            expenses: (category.expenses || [])
                .map((expense) => carryExpense(expense, shift))
                .filter(Boolean)
                .map((expense) => {
                    fixedCount += 1
                    return expense
                })
        }))
    }

    markDone(now)
    return { budget, fixedCount }
}
