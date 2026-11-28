// Etiquetas e lucro por produto no Negócio (RF-23).
// Lucro = o que vendeu - (custo informado na venda + gastos com a mesma etiqueta).

function key(text) {
    return String(text || '').trim().toLowerCase()
}

function label(text) {
    const clean = String(text || '').trim()
    return clean.charAt(0).toUpperCase() + clean.slice(1)
}

// Etiquetas já usadas em todos os períodos, para sugerir no campo.
export function listTags(periods) {
    const seen = new Map()
    ;(periods || []).forEach((period) => {
        ;[...(period.incomes || []), ...(period.expenses || [])].forEach((item) => {
            if (item.tag?.trim() && !seen.has(key(item.tag))) seen.set(key(item.tag), label(item.tag))
        })
    })
    return [...seen.values()].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

// Uma linha por produto: a etiqueta, ou a descrição quando a venda não tem etiqueta.
export function profitByProduct(period) {
    const rows = new Map()
    const row = (name) => {
        const id = key(name)
        if (!rows.has(id)) rows.set(id, { name: label(name), sold: 0, cost: 0, hasCost: false, count: 0 })
        return rows.get(id)
    }

    ;(period?.incomes || []).forEach((income) => {
        const item = row(income.tag || income.description)
        item.sold += Number(income.value) || 0
        item.count += 1
        if (Number(income.cost) > 0) {
            item.cost += Number(income.cost)
            item.hasCost = true
        }
    })
    ;(period?.expenses || []).forEach((expense) => {
        if (!expense.tag?.trim() || !rows.has(key(expense.tag))) return
        const item = rows.get(key(expense.tag))
        item.cost += Number(expense.value) || 0
        item.hasCost = true
    })

    return [...rows.values()]
        .map((item) => ({ ...item, profit: item.sold - item.cost, margin: item.sold > 0 ? ((item.sold - item.cost) / item.sold) * 100 : 0 }))
        .sort((a, b) => (b.hasCost - a.hasCost) || b.profit - a.profit || b.sold - a.sold)
}
