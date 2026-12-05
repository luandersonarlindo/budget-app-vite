// Metas (RF-17, S2-10: "meta da moto", "meta da geladeira"): quanto falta e em que mês chego.
// Começa simples, como a S2-10 sugeriu: sem comparação entre meses (o retrato do mês já compara).
// Ficam na chave 'goals' do aparelho, que entra na cópia automática e na cópia de segurança.
// Formato: [{ id, name, target, monthly, deposits: [{ id, date, value }] }]
import { useEffect, useState } from 'react'
import { newId } from './id'
import { onDataReplaced } from './dataEvents'
import { monthLabel } from './months'

export const GOALS_KEY = 'goals'
const round = (n) => Math.round(n * 100) / 100

export function readGoals() {
    try {
        const value = JSON.parse(localStorage.getItem(GOALS_KEY) || '[]')
        return Array.isArray(value) ? value : []
    } catch {
        return []
    }
}

export function savedOf(goal) {
    return round((goal?.deposits || []).reduce((acc, d) => acc + (Number(d.value) || 0), 0))
}

function monthsBetween(from, to) {
    const [fy, fm] = from.split('-').map(Number)
    const [ty, tm] = to.split('-').map(Number)
    return (ty - fy) * 12 + (tm - fm)
}

function addMonths(key, n) {
    const [y, m] = key.split('-').map(Number)
    const date = new Date(y, m - 1 + n, 1)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

// Ritmo: o que a pessoa disse que vai guardar por mês; sem isso, a média desde o primeiro depósito.
export function goalForecast(goal, today) {
    const target = Number(goal?.target) || 0
    const saved = savedOf(goal)
    const left = round(Math.max(0, target - saved))
    const pct = target > 0 ? Math.min(100, (saved / target) * 100) : 0
    if (left === 0) return { saved, left, pct, done: true, pace: 0, month: null, source: null }
    const month = today.slice(0, 7)
    let pace = Number(goal?.monthly) || 0
    let source = pace > 0 ? 'plano' : null
    if (!pace) {
        const dates = (goal?.deposits || []).map((d) => d.date).filter(Boolean).sort()
        if (dates.length) {
            const span = monthsBetween(dates[0].slice(0, 7), month) + 1
            pace = round(saved / Math.max(1, span))
            source = 'ritmo'
        }
    }
    if (!(pace > 0)) return { saved, left, pct, done: false, pace: 0, month: null, source: null }
    const months = Math.ceil(left / pace - 1e-9)
    // Se ainda não guardou neste mês, este mês também conta como um dos meses de guardar.
    const savedThisMonth = (goal?.deposits || []).some((d) => String(d.date || '').startsWith(month))
    const reach = addMonths(month, savedThisMonth ? months : months - 1)
    return { saved, left, pct, done: false, pace, months, month: reach, label: monthLabel(reach).toLowerCase(), source }
}

// Mesclar metas de dois aparelhos: junta por id; os depósitos se somam pelo id deles.
export function mergeGoals(current, incoming) {
    const result = new Map((current || []).map((goal) => [goal.id, goal]))
    ;(incoming || []).forEach((goal) => {
        const mine = result.get(goal.id)
        if (!mine) { result.set(goal.id, goal); return }
        const ids = new Set((mine.deposits || []).map((d) => d.id))
        result.set(goal.id, { ...goal, ...mine, deposits: [...(mine.deposits || []), ...(goal.deposits || []).filter((d) => !ids.has(d.id))] })
    })
    return [...result.values()]
}

export function useGoals() {
    const [goals, setGoals] = useState(readGoals)
    useEffect(() => onDataReplaced(() => setGoals(readGoals())), [])
    const save = (updater) => setGoals((prev) => {
        const next = updater(prev)
        localStorage.setItem(GOALS_KEY, JSON.stringify(next))
        return next
    })
    return {
        goals,
        addGoal: ({ name, target, monthly }) => save((prev) => [...prev, { id: newId(), name, target, monthly: monthly || 0, deposits: [] }]),
        updateGoal: (id, patch) => save((prev) => prev.map((goal) => (goal.id === id ? { ...goal, ...patch } : goal))),
        removeGoal: (id) => save((prev) => prev.filter((goal) => goal.id !== id)),
        // link: { budgetId, categoryId, expenseId } quando o depósito também foi anotado no mês.
        addDeposit: (id, value, date, link = null) => save((prev) => prev.map((goal) => (goal.id === id ? { ...goal, deposits: [...(goal.deposits || []), { id: newId(), date, value: round(value), ...(link ? { link } : {}) }] } : goal))),
        removeDeposit: (id, depositId) => save((prev) => prev.map((goal) => (goal.id === id ? { ...goal, deposits: (goal.deposits || []).filter((d) => d.id !== depositId) } : goal)))
    }
}
