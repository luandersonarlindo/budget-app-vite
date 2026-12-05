import { newId } from './id'
import { SETTINGS_KEY, mergeSettings } from './businessSettings'
import { GOALS_KEY, mergeGoals } from './goals'

// Importar sem duplicar (simulação 2026-11-17, recomendação #12) e juntando lançamento por lançamento
// (fase A, RF-34). Antes, um mês com o mesmo nome e algum gasto diferente entrava ao lado, como
// "Nov-2026 (importado)", e as duas pessoas ficavam com duas versões do mesmo mês (simulação 9).
//
// - item idêntico a um que já existe (ignorando ids) é pulado;
// - mesmo nome (e mesmo mês, quando os dois têm): os lançamentos que faltam entram no item que já existe;
// - nome novo: o item entra inteiro, com ids novos para não colidir.
// Limite: apagar ou corrigir um lançamento não passa de um aparelho para o outro (precisa de servidor).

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
        if ('id' in value) copy.id = newId()
        return copy
    }
    return value
}

// Categorias de orçamento usam ids fixos ('essenciais', 'financeiras', 'estilo') que ligam
// o orçamento às categorias disponíveis; por isso só os ids de nível de cima e das despesas são trocados.
function renewBudgetIds(budget) {
    return {
        ...budget,
        id: newId(),
        categories: (budget.categories || []).map((category) => ({
            ...category,
            expenses: (category.expenses || []).map((expense) => ({ ...expense, id: newId() }))
        }))
    }
}

// Junta à lista os lançamentos que ainda não estão nela. Devolve { list, added }.
function mergeEntries(current, incoming) {
    const known = new Set((current || []).map(fingerprint))
    const extra = []
    ;(incoming || []).forEach((entry) => {
        const print = fingerprint(entry)
        if (known.has(print)) return
        known.add(print)
        extra.push({ ...entry, id: newId() })
    })
    return { list: [...(current || []), ...extra], added: extra.length }
}

function mergeBudgetInto(target, incoming) {
    let added = 0
    const categories = (target.categories || []).map((category) => {
        const from = (incoming.categories || []).find((item) => item.id === category.id)
        if (!from) return category
        const merged = mergeEntries(category.expenses, from.expenses)
        added += merged.added
        return { ...category, expenses: merged.list }
    })
    ;(incoming.categories || []).forEach((category) => {
        if (categories.some((item) => item.id === category.id)) return
        const expenses = (category.expenses || []).map((expense) => ({ ...expense, id: newId() }))
        added += expenses.length
        categories.push({ ...category, expenses })
    })
    return { item: { ...target, categories }, added }
}

function mergePeriodInto(target, incoming) {
    const incomes = mergeEntries(target.incomes, incoming.incomes)
    const expenses = mergeEntries(target.expenses, incoming.expenses)
    return { item: { ...target, incomes: incomes.list, expenses: expenses.list }, added: incomes.added + expenses.added }
}

function sameMonth(a, b) {
    return !a.month || !b.month || a.month === b.month
}

// Devolve { toAdd, toUpdate: [{ id, item }], skipped, entriesAdded }.
export function mergeImported(existing, incoming, kind) {
    if (!Array.isArray(incoming)) {
        throw new Error('Esse arquivo não tem o formato esperado. Use um arquivo exportado por este app.')
    }

    const known = new Set((existing || []).map(fingerprint))
    const working = new Map((existing || []).map((item) => [item.id, item]))
    const updated = new Set()
    const newIds = new Set()
    const toAdd = []
    let skipped = 0
    let entriesAdded = 0

    incoming.forEach((item) => {
        if (!item || typeof item !== 'object') return
        const print = fingerprint(item)
        if (known.has(print)) {
            skipped += 1
            return
        }
        known.add(print)

        const target = [...working.values()].find((current) => current?.name === item.name && sameMonth(current, item))
        if (target) {
            const { item: merged, added } = kind === 'budgets' ? mergeBudgetInto(target, item) : mergePeriodInto(target, item)
            if (added === 0) {
                skipped += 1
                return
            }
            working.set(target.id, merged)
            if (!newIds.has(target.id)) updated.add(target.id)
            entriesAdded += added
            return
        }

        const renewed = kind === 'budgets' ? renewBudgetIds(item) : renewIds(item)
        toAdd.push(renewed)
        newIds.add(renewed.id)
        working.set(renewed.id, renewed)
    })

    const toUpdate = [...updated].map((id) => ({ id, item: working.get(id) }))
    return { toAdd: toAdd.map((item) => working.get(item.id)), toUpdate, skipped, entriesAdded }
}

export function importSummary({ toAdd, toUpdate = [], skipped, entriesAdded = 0 }, singular, plural) {
    if (toAdd.length === 0 && toUpdate.length === 0 && skipped === 0) return 'O arquivo está vazio.'
    const parts = []
    if (toAdd.length > 0) parts.push(`${toAdd.length} ${toAdd.length === 1 ? singular : plural} novo${toAdd.length === 1 ? '' : 's'}`)
    if (toUpdate.length > 0) parts.push(`${entriesAdded} lançamento${entriesAdded === 1 ? '' : 's'} juntado${entriesAdded === 1 ? '' : 's'} a ${toUpdate.length} ${toUpdate.length === 1 ? singular : plural} que você já tinha`)
    if (skipped > 0) parts.push(`${skipped} já estava${skipped === 1 ? ' igual e foi pulado' : 'm iguais e foram pulados'}`)
    return `${parts.join('; ')}.`
}

// Junta uma cópia completa (todos os módulos) com o que já está no aparelho.
export function mergeBackupData(current, incoming) {
    const settings = mergeSettings(current[SETTINGS_KEY], incoming[SETTINGS_KEY])
    const budgets = mergeImported(current.budgets, incoming.budgets, 'budgets')
    const periods = mergeImported(current.businessPeriods, incoming.businessPeriods, 'periods')
    const apply = (list, result) => [
        ...list.map((item) => result.toUpdate.find((entry) => entry.id === item.id)?.item || item),
        ...result.toAdd
    ]
    const categoryIds = new Set((current.categories || []).map((category) => category.id))
    return {
        data: {
            budgets: apply(current.budgets || [], budgets),
            businessPeriods: apply(current.businessPeriods || [], periods),
            categories: [...(current.categories || []), ...(incoming.categories || []).filter((category) => !categoryIds.has(category.id))],
            [SETTINGS_KEY]: settings,
            [GOALS_KEY]: mergeGoals(current[GOALS_KEY], incoming[GOALS_KEY])
        },
        summary: [
            (incoming.budgets || []).length > 0 && `Casa: ${importSummary(budgets, 'mês', 'meses')}`,
            (incoming.businessPeriods || []).length > 0 && `Negócio: ${importSummary(periods, 'período', 'períodos')}`
        ].filter(Boolean)
    }
}
