// Resumo da semana para mandar no WhatsApp (RF-32): desafio em grupo, dupla de cobrança.
import { formatCurrency } from './formatters'
import { formatDate } from './dates'
import { listReceivables, sumRemaining } from './receivables'
import { businessExpenses } from './businessMath'
import { calculateTotalSpent, isExpenseCounted } from './expenseCalculations'

const ISO = /^\d{4}-\d{2}-\d{2}$/

function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// Segunda a domingo da semana de `today`.
export function weekRange(today) {
    const [year, month, day] = today.split('-').map(Number)
    const start = new Date(year, month - 1, day)
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
    const end = new Date(start)
    end.setDate(end.getDate() + 6)
    return { start: toISO(start), end: toISO(end) }
}

function inWeek(item, range) {
    return ISO.test(item?.date || '') && item.date >= range.start && item.date <= range.end
}

const sum = (items) => items.reduce((acc, item) => acc + (Number(item.value) || 0), 0)

export function budgetWeekSummary(budget, today) {
    const range = weekRange(today)
    const expenses = (budget?.categories || []).flatMap((category) => (category.expenses || [])
        .filter((expense) => inWeek(expense, range) && isExpenseCounted(expense))
        .map((expense) => ({ ...expense, category: category.name })))
    const byCategory = {}
    expenses.forEach((expense) => { byCategory[expense.category] = (byCategory[expense.category] || 0) + (Number(expense.value) || 0) })
    const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 3)
    const spentMonth = calculateTotalSpent((budget?.categories || []).flatMap((category) => category.expenses || []))
    const left = (Number(budget?.value) || 0) - spentMonth

    return [
        `📒 Minha semana (${formatDate(range.start).slice(0, 5)} a ${formatDate(range.end).slice(0, 5)})`,
        expenses.length > 0
            ? `Gastei ${formatCurrency(sum(expenses))} em ${expenses.length} anotaç${expenses.length !== 1 ? 'ões' : 'ão'}.`
            : 'Não anotei gastos nesta semana.',
        ...top.map(([name, value]) => `• ${name}: ${formatCurrency(value)}`),
        left >= 0 ? `Ainda sobram ${formatCurrency(left)} no mês.` : `Passei ${formatCurrency(-left)} do que entra no mês.`,
        '',
        'Anotado no Budget App'
    ].join('\n')
}

export function businessWeekSummary(periods, today) {
    const range = weekRange(today)
    const incomes = (periods || []).flatMap((period) => (period.incomes || []).filter((income) => inWeek(income, range)))
    const expenses = (periods || []).flatMap((period) => businessExpenses(period.expenses).filter((expense) => inWeek(expense, range)))
    const sold = sum(incomes)
    const spent = sum(expenses)
    const fiado = sumRemaining(listReceivables(periods))

    return [
        `🏪 Meu negócio na semana (${formatDate(range.start).slice(0, 5)} a ${formatDate(range.end).slice(0, 5)})`,
        `Vendi ${formatCurrency(sold)} e gastei ${formatCurrency(spent)}.`,
        sold - spent >= 0 ? `Sobrou ${formatCurrency(sold - spent)}.` : `Faltou ${formatCurrency(spent - sold)}.`,
        fiado > 0 ? `Falta receber ${formatCurrency(fiado)} de fiado.` : 'Ninguém me deve fiado.',
        '',
        'Anotado no Budget App'
    ].join('\n')
}

export function whatsappShareLink(text) {
    return `https://wa.me/?text=${encodeURIComponent(text)}`
}
