// Mês como texto 'AAAA-MM' (mesmo prefixo das datas 'AAAA-MM-DD' dos lançamentos).
const MONTH_NAMES = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

export function monthKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function addMonthsKey(key, months) {
    const [year, month] = key.split('-').map(Number)
    return monthKey(new Date(year, month - 1 + months, 1))
}

// '2026-11' -> 'Novembro 2026'
export function monthLabel(key) {
    if (!/^\d{4}-\d{2}$/.test(key || '')) return ''
    const [year, month] = key.split('-').map(Number)
    return `${MONTH_NAMES[month - 1]} ${year}`
}

export function monthName(key) {
    return monthLabel(key).split(' ')[0]
}

// Mês de um orçamento: o campo `month` (orçamentos criados a partir da fase A) ou,
// nos antigos, o mês que mais aparece nas datas dos lançamentos. null se não der para saber.
export function budgetMonth(budget) {
    if (/^\d{4}-\d{2}$/.test(budget?.month || '')) return budget.month

    const counts = {}
    ;(budget?.categories || []).forEach((category) => {
        ;(category.expenses || []).forEach((expense) => {
            const key = /^\d{4}-\d{2}-\d{2}$/.test(expense?.date || '') ? expense.date.slice(0, 7) : null
            if (key) counts[key] = (counts[key] || 0) + 1
        })
    })
    const [best] = Object.entries(counts).sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0]))
    return best ? best[0] : null
}
