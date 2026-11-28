// DAS do MEI (RF-22): vence todo dia 20. Guardamos só os meses marcados como pagos.
export const DAS_DAY = 20
const KEY = 'dasPaid'

export function readDasPaid() {
    try {
        const value = JSON.parse(localStorage.getItem(KEY) || '[]')
        return Array.isArray(value) ? value : []
    } catch {
        return []
    }
}

export function setDasPaid(month, paid) {
    const months = new Set(readDasPaid())
    if (paid) months.add(month)
    else months.delete(month)
    localStorage.setItem(KEY, JSON.stringify([...months].sort()))
}

// today 'AAAA-MM-DD' -> { month, due, daysLeft, state: 'pago' | 'atrasado' | 'vence-hoje' | 'a-vencer' }
export function dasStatus(today, paidMonths = []) {
    const month = today.slice(0, 7)
    const due = `${month}-${String(DAS_DAY).padStart(2, '0')}`
    const day = Number(today.slice(8, 10))
    const daysLeft = DAS_DAY - day
    let state = 'a-vencer'
    if (paidMonths.includes(month)) state = 'pago'
    else if (daysLeft < 0) state = 'atrasado'
    else if (daysLeft === 0) state = 'vence-hoje'
    return { month, due, daysLeft, state }
}
