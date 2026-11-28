// "Quem pagou o quê" e o acerto do mês entre duas pessoas, num celular só (RF-19).
// budget.split = { people: ['Rafael', 'Thaís'], share: 50 }  -> share é a parte da 1ª pessoa, em %.
// Cada gasto guarda paidBy: 0 ou 1 (sem paidBy conta como a 1ª pessoa).
import { isExpenseCounted } from './expenseCalculations'

export function normalizeSplit(split) {
    const people = (split?.people || []).map((name) => String(name || '').trim())
    if (people.length !== 2 || !people[0] || !people[1]) return null
    const share = Math.min(100, Math.max(0, Math.round(Number(split.share))))
    return { people, share: Number.isNaN(share) ? 50 : share }
}

const round = (value) => Math.round(value * 100) / 100

export function settleUp(budget) {
    const split = normalizeSplit(budget?.split)
    if (!split) return null
    const paid = [0, 0]
    ;(budget.categories || []).forEach((category) => {
        ;(category.expenses || []).filter(isExpenseCounted).forEach((expense) => {
            paid[expense.paidBy === 1 ? 1 : 0] += Number(expense.value) || 0
        })
    })
    const total = paid[0] + paid[1]
    const fair = [total * split.share / 100, total * (100 - split.share) / 100]
    const balance = round(paid[0] - fair[0]) // > 0: a 1ª pagou a mais e tem a receber
    let debtor = null
    let creditor = null
    if (balance > 0.004) { debtor = 1; creditor = 0 } else if (balance < -0.004) { debtor = 0; creditor = 1 }
    return {
        people: split.people,
        share: split.share,
        paid: paid.map(round),
        fair: fair.map(round),
        total: round(total),
        amount: Math.abs(balance),
        debtor,
        creditor
    }
}
