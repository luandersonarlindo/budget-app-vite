// Hábito (passo 5, simulação 5 da série 2): só 1 de 16 anotou com regularidade.
// RF-56: quem volta depois de dias sem anotar vê "Quanto você gastou nesses dias?" e põe um total só.
// RF-57: na virada do mês, um retrato do mês que passou, para mandar no WhatsApp.
import { budgetMonth, monthName } from './months'
import { isExpenseCounted } from './expenseCalculations'
import { formatCurrency } from './formatters'

const ISO = /^\d{4}-\d{2}-\d{2}$/
const GAP_KEY = 'gapSkippedUntil'
const PORTRAIT_KEY = 'portraitSeen'

function shiftISO(iso, days) {
    const [y, m, d] = iso.split('-').map(Number)
    const date = new Date(Date.UTC(y, m - 1, d + days))
    return date.toISOString().slice(0, 10)
}

function read(key) {
    try {
        return localStorage.getItem(key)
    } catch {
        return null
    }
}

function write(key, value) {
    try {
        localStorage.setItem(key, value)
    } catch {
        // sem armazenamento: o aviso volta na próxima visita, sem prejuízo
    }
}

// Anotação feita pela pessoa: conta fixa e parcela entram sozinhas no mês novo e não contam.
function isNote(expense) {
    return ISO.test(expense?.date || '') && !expense.recurring && !expense.installment && isExpenseCounted(expense)
}

// O último dia ANTES de hoje com algo anotado, em qualquer mês. Anotar hoje não esconde a pergunta.
export function lastNoteDay(budgets, today) {
    let last = null
    for (const budget of budgets || []) {
        for (const category of budget.categories || []) {
            for (const expense of category.expenses || []) {
                if (isNote(expense) && expense.date < today && (!last || expense.date > last)) last = expense.date
            }
        }
    }
    return last
}

// Dias sem anotar no mês aberto: { start, end, days } ou null.
// Só pergunta no mês de hoje, quando faltam 2 dias ou mais, e se a pessoa já anotou alguma vez.
export function gapToFill(budget, budgets, today, skippedUntil = read(GAP_KEY)) {
    if (!budget || budgetMonth(budget) !== today.slice(0, 7)) return null
    const last = lastNoteDay(budgets, today)
    if (!last) return null
    const firstOfMonth = `${today.slice(0, 7)}-01`
    const start = shiftISO(last, 1) > firstOfMonth ? shiftISO(last, 1) : firstOfMonth
    const end = shiftISO(today, -1)
    if (start > end) return null
    const days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1
    if (days < 2) return null
    if (skippedUntil && skippedUntil >= end) return null
    return { start, end, days }
}

export function skipGap(gap) {
    if (gap) write(GAP_KEY, gap.end)
}

const short = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`

// "Gastos de 12 a 14/12" (ou "de 30/11 a 02/12" quando passa de um mês para outro).
export function gapLabel(gap) {
    if (gap.start.slice(0, 7) === gap.end.slice(0, 7)) return `Gastos de ${gap.start.slice(8, 10)} a ${short(gap.end)}`
    return `Gastos de ${short(gap.start)} a ${short(gap.end)}`
}

// O gasto que entra no lugar dos dias sem anotar: um total, no último dia do intervalo.
export function gapExpense(gap, value) {
    return { description: gapLabel(gap), value: Math.round(Number(value) * 100) / 100, date: gap.end, status: 'pago' }
}

function totals(budget) {
    const byCategory = (budget?.categories || []).map((category) => ({
        name: category.name,
        value: (category.expenses || []).filter(isExpenseCounted).reduce((acc, e) => acc + (Number(e.value) || 0), 0)
    }))
    const spent = byCategory.reduce((acc, c) => acc + c.value, 0)
    const top = byCategory.filter((c) => c.value > 0).sort((a, b) => b.value - a.value)[0] || null
    const income = Number(budget?.value) || 0
    return { income, spent, left: income - spent, top }
}

function previousKey(key) {
    const [y, m] = key.split('-').map(Number)
    return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`
}

// Retrato de um mês: entrou, gastou, sobrou, o tipo mais alto e o mês anterior (se houver).
export function monthPortrait(budgets, month) {
    const budget = (budgets || []).find((item) => budgetMonth(item) === month)
    if (!budget) return null
    const current = totals(budget)
    const before = (budgets || []).find((item) => budgetMonth(item) === previousKey(month))
    return { month, ...current, previous: before ? { month: previousKey(month), spent: totals(before).spent } : null }
}

// Mostra o retrato do mês que passou nos 10 primeiros dias do mês, uma vez (até fechar).
export function portraitToShow(budgets, today, seen = read(PORTRAIT_KEY)) {
    if (Number(today.slice(8, 10)) > 10) return null
    const month = previousKey(today.slice(0, 7))
    if (seen === month) return null
    const portrait = monthPortrait(budgets, month)
    if (!portrait || portrait.spent === 0) return null
    return portrait
}

export function markPortraitSeen(month) {
    write(PORTRAIT_KEY, month)
}

const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1)

// Tom sem culpa (S2-5): diz o que aconteceu, sem barra vermelha nem bronca.
export function portraitLines(portrait) {
    const name = monthName(portrait.month)
    const lines = [
        `${cap(name)} fechou: entrou ${formatCurrency(portrait.income)}, gastou ${formatCurrency(portrait.spent)}.`,
        portrait.left >= 0 ? `Sobrou ${formatCurrency(portrait.left)}.` : `Passou ${formatCurrency(-portrait.left)} do que entrou.`
    ]
    if (portrait.top) lines.push(`Onde mais foi: ${portrait.top.name} (${formatCurrency(portrait.top.value)}).`)
    if (portrait.previous) {
        const diff = portrait.spent - portrait.previous.spent
        const prevName = monthName(portrait.previous.month).toLowerCase()
        if (Math.abs(diff) < 0.005) lines.push(`Igual a ${prevName}.`)
        else lines.push(`Em ${prevName} você gastou ${formatCurrency(portrait.previous.spent)} (${formatCurrency(Math.abs(diff))} a ${diff < 0 ? 'menos' : 'mais'} agora).`)
    }
    return lines
}

export function portraitText(portrait) {
    return [`📒 Meu mês de ${monthName(portrait.month).toLowerCase()}`, ...portraitLines(portrait), '', 'Anotado no Budget App'].join('\n')
}
