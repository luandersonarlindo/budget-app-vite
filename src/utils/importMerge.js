// Importar JSON sem duplicar (simulação 2026-11-17, recomendação #12).
// - item idêntico a um que já existe (ignorando ids) é pulado;
// - mesmo nome com conteúdo diferente entra como "Nome (importado)";
// - todos os ids são gerados de novo para não colidir.

function withoutIds(value) {
    if (Array.isArray(value)) return value.map(withoutIds)
    if (value && typeof value === 'object') {
        return Object.fromEntries(
            Object.keys(value)
                .filter((key) => key !== 'id')
                .sort()
                .map((key) => [key, withoutIds(value[key])])
        )
    }
    return value
}

const fingerprint = (item) => JSON.stringify(withoutIds(item))

function renewIds(value) {
    if (Array.isArray(value)) return value.map(renewIds)
    if (value && typeof value === 'object') {
        const copy = Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, renewIds(inner)]))
        if ('id' in value) copy.id = crypto.randomUUID()
        return copy
    }
    return value
}

// Categorias de orçamento usam ids fixos ('essenciais', 'financeiras', 'estilo') que ligam
// o orçamento às categorias disponíveis; por isso só os ids de nível de cima e das despesas são trocados.
function renewBudgetIds(budget) {
    return {
        ...budget,
        id: crypto.randomUUID(),
        categories: (budget.categories || []).map((category) => ({
            ...category,
            expenses: (category.expenses || []).map((expense) => ({ ...expense, id: crypto.randomUUID() }))
        }))
    }
}

export function mergeImported(existing, incoming, kind) {
    if (!Array.isArray(incoming)) {
        throw new Error('Esse arquivo não tem o formato esperado. Use um arquivo exportado por este app.')
    }

    const known = new Set((existing || []).map(fingerprint))
    const names = new Set((existing || []).map((item) => item?.name))
    const toAdd = []
    let skipped = 0

    incoming.forEach((item) => {
        if (!item || typeof item !== 'object') return
        const print = fingerprint(item)
        if (known.has(print)) {
            skipped += 1
            return
        }
        known.add(print)

        const renewed = kind === 'budgets' ? renewBudgetIds(item) : renewIds(item)
        if (names.has(renewed.name)) renewed.name = `${renewed.name} (importado)`
        names.add(renewed.name)
        toAdd.push(renewed)
    })

    return { toAdd, skipped }
}

export function importSummary({ toAdd, skipped }, singular, plural) {
    if (toAdd.length === 0 && skipped === 0) return 'O arquivo está vazio.'
    const parts = []
    if (toAdd.length > 0) parts.push(`${toAdd.length} ${toAdd.length === 1 ? singular : plural} importado${toAdd.length === 1 ? '' : 's'}`)
    if (skipped > 0) parts.push(`${skipped} já existia${skipped === 1 ? '' : 'm'} e ${skipped === 1 ? 'foi pulado' : 'foram pulados'}`)
    return `${parts.join('; ')}.`
}
