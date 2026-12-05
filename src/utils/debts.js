// Dívidas com plano de quitação (RF-63, S2-1 e S2-10): "qual pagar primeiro e em que mês acaba".
// Ficam na mesma chave das metas ('goals', com kind: 'divida'): assim entram sem mudança na cópia automática,
// na cópia de segurança e na junção entre aparelhos (mergeGoals junta os pagamentos pelo id).
// Formato: { id, kind: 'divida', name, balance (quanto deve hoje), rate (% de juros ao mês), payment (quanto paga por mês),
//            deposits: [{ id, date, value }] (os pagamentos, só como histórico) }
import { useEffect, useState } from 'react'
import { GOALS_KEY, readGoals } from './goals'
import { newId } from './id'
import { onDataReplaced } from './dataEvents'
import { monthLabel } from './months'

export const DEBT = 'divida'
const round = (n) => Math.round(Number(n || 0) * 100) / 100
const MAX_MONTHS = 600

// '2027-10' -> 'outubro de 2027'
const spoken = (key) => { const [name, year] = monthLabel(key).split(' '); return `${name.toLowerCase()} de ${year}` }

export const isDebt = (item) => item?.kind === DEBT

function addMonths(key, n) {
    const [y, m] = key.split('-').map(Number)
    const date = new Date(y, m - 1 + n, 1)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

// Ordem para pagar: primeiro a de juros mais alto (é a que mais cresce); no empate, a menor (acaba antes).
export function payOrder(debts) {
    return [...(debts || [])].filter((debt) => Number(debt.balance) > 0)
        .sort((a, b) => (Number(b.rate) || 0) - (Number(a.rate) || 0) || Number(a.balance) - Number(b.balance))
}

// Simula mês a mês. Cada dívida recebe o que a pessoa paga nela; com rollover, o que fica livre
// quando uma acaba vai para a próxima da ordem. Devolve, por id, em quantos meses acaba e os juros até lá.
export function simulate(debts, { rollover = true } = {}) {
    const order = payOrder(debts)
    const state = order.map((debt) => ({ id: debt.id, balance: round(debt.balance), rate: (Number(debt.rate) || 0) / 100, payment: round(debt.payment), interest: 0, months: null }))
    const budget = round(state.reduce((sum, item) => sum + item.payment, 0))
    for (let month = 1; month <= MAX_MONTHS && state.some((item) => item.months === null); month += 1) {
        const active = state.filter((item) => item.months === null)
        active.forEach((item) => {
            const interest = round(item.balance * item.rate)
            item.interest = round(item.interest + interest)
            item.balance = round(item.balance + interest)
        })
        let left = budget
        active.forEach((item) => {
            const pay = Math.min(item.balance, item.payment)
            item.balance = round(item.balance - pay)
            left = round(left - pay)
        })
        // O que sobrou no mês (de uma que acabou ou terminou com menos) vai para a próxima da ordem.
        if (rollover) {
            active.forEach((item) => {
                if (left <= 0 || item.balance <= 0) return
                const extra = Math.min(item.balance, left)
                item.balance = round(item.balance - extra)
                left = round(left - extra)
            })
        }
        active.forEach((item) => { if (item.balance <= 0.004) item.months = month })
    }
    return Object.fromEntries(state.map((item) => [item.id, { months: item.months, interest: item.interest }]))
}

// O que a tela mostra: a ordem, o mês em que cada uma acaba, quando acaba tudo e quanto adianta seguir a ordem.
export function debtPlan(debts, today) {
    const month = today.slice(0, 7)
    const order = payOrder(debts)
    const withPlan = simulate(order)
    const alone = simulate(order, { rollover: false })
    const finish = (months) => (months ? addMonths(month, months - 1) : null)
    const items = order.map((debt, index) => {
        const monthlyInterest = round(Number(debt.balance) * (Number(debt.rate) || 0) / 100)
        const result = withPlan[debt.id]
        return {
            debt,
            position: index + 1,
            monthlyInterest,
            never: !(Number(debt.payment) > monthlyInterest) && !result.months,
            // Hoje cresce, mas acaba quando o dinheiro das outras vier para ela.
            growing: !(Number(debt.payment) > monthlyInterest) && Boolean(result.months),
            months: result.months,
            ends: finish(result.months),
            endsLabel: result.months ? spoken(finish(result.months)) : null,
            interest: result.interest
        }
    })
    const lastWith = Math.max(0, ...items.map((item) => item.months || 0))
    const lastAlone = Math.max(0, ...order.map((debt) => alone[debt.id].months || 0))
    const allEnd = items.length > 0 && items.every((item) => item.months)
    return {
        items,
        total: round(order.reduce((sum, debt) => sum + Number(debt.balance), 0)),
        monthly: round(order.reduce((sum, debt) => sum + (Number(debt.payment) || 0), 0)),
        allEnds: allEnd ? finish(lastWith) : null,
        allEndsLabel: allEnd ? spoken(finish(lastWith)) : null,
        savedMonths: allEnd && order.every((debt) => alone[debt.id].months) ? lastAlone - lastWith : 0
    }
}

export function useDebts() {
    const [all, setAll] = useState(readGoals)
    useEffect(() => onDataReplaced(() => setAll(readGoals())), [])
    // Grava fora do setState: em modo de desenvolvimento o React roda a função duas vezes, e a dívida entrava em dobro.
    const save = (updater) => {
        const next = updater(readGoals())
        localStorage.setItem(GOALS_KEY, JSON.stringify(next))
        setAll(next)
    }
    return {
        debts: all.filter(isDebt),
        addDebt: ({ name, balance, rate, payment }) => save((prev) => [...prev, { id: newId(), kind: DEBT, name, balance: round(balance), rate: Number(rate) || 0, payment: round(payment), deposits: [] }]),
        updateDebt: (id, patch) => save((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item))),
        removeDebt: (id) => save((prev) => prev.filter((item) => item.id !== id)),
        // Paguei: diminui o que deve e guarda o pagamento no histórico.
        pay: (id, value, date, link = null) => save((prev) => prev.map((item) => (item.id === id
            ? { ...item, balance: round(Math.max(0, Number(item.balance) - value)), deposits: [...(item.deposits || []), { id: newId(), date, value: round(value), ...(link ? { link } : {}) }] }
            : item)))
    }
}
