// Compra parcelada (RF-15): "3 de 12" passa sozinha para os meses seguintes até a última parcela.
import { addMonthsISO } from './dates'
import { newId } from './id'

export function normalizeInstallment(installment) {
    const number = Math.trunc(Number(installment?.number))
    const total = Math.trunc(Number(installment?.total))
    if (!(number >= 1) || !(total >= 2) || number > total || total > 120) return null
    return { number, total }
}

// Passa para o mês seguinte: conta fixa sempre; parcela só se ainda não era a última.
export function carriesOver(expense) {
    if (expense?.recurring) return true
    const installment = normalizeInstallment(expense?.installment)
    return Boolean(installment && installment.number < installment.total)
}

// O gasto no mês `shift` meses depois, ou null se a parcelada já terminou nesse mês.
export function carryExpense(expense, shift = 1) {
    if (!carriesOver(expense)) return null
    const base = { ...expense, id: newId(), status: 'pendente', date: addMonthsISO(expense.date, shift) }
    if (expense.recurring) return base
    const { number, total } = normalizeInstallment(expense.installment)
    if (number + shift > total) return null
    return { ...base, installment: { number: number + shift, total } }
}

// Quanto falta pagar depois desta parcela (o saldo devedor da compra).
export function remainingAfter(expense) {
    const installment = normalizeInstallment(expense?.installment)
    if (!installment) return 0
    return Math.round((Number(expense.value) || 0) * (installment.total - installment.number) * 100) / 100
}

export function installmentLabel(expense) {
    const installment = normalizeInstallment(expense?.installment)
    return installment ? `${installment.number} de ${installment.total}` : ''
}

// Lançamento rápido: "geladeira 3 de 12 250" ou "geladeira 3/12 250" -> parcela 3 de 12, valor 250.
export function extractInstallment(text) {
    const match = String(text || '').match(/\b(?:parcela\s+)?(\d{1,3})\s*(?:de|\/)\s*(\d{1,3})\b(?!\s*(?:reais|real|,|\.\d))/i)
    if (!match) return { text, installment: null }
    const installment = normalizeInstallment({ number: match[1], total: match[2] })
    if (!installment) return { text, installment: null }
    return { text: text.replace(match[0], ' ').replace(/\s+/g, ' ').trim(), installment }
}
