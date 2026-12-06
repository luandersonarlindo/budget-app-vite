// Dinheiro de casa, itens que ficaram para depois (2026-12-05):
// RF-10 (o que entrou, somado por fonte) e RF-16 (quanto dá para gastar por dia).
// O RF-18 (ajudei / emprestei) saiu em 2026-12-05: é um gasto comum (docs/analise-essencia.md).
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
