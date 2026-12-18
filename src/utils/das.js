// DAS do MEI, mês a mês (RF-64, decisão D8). Refaz o RF-22, retirado em 2026-11-28.
// Cada mês de trabalho (competência) tem um DAS que vence no dia 20 do mês seguinte.
// Guardamos só o mês de início e a data em que cada um foi pago (businessSettings).
// Sem calcular valor nem multa: isso fica no Portal do Empreendedor.
import { monthLabel } from './months'

export const DAS_DAY = 20
export const PGMEI_URL = 'https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/pgmei.app/Identificacao'

export function nextMonth(key) {
    const [y, m] = key.split('-').map(Number)
    return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`
}

export function dueDate(month) {
    return `${nextMonth(month)}-${DAS_DAY}`
}

// Uma linha por competência, do início até o mês de hoje, da mais nova para a mais antiga.
// state: 'pago' | 'a-vencer' | 'atrasado'
// O começo é o mês informado na aba DAS ou, se não houver, o mês em que o MEI abriu (relatório do ano):
// é o mesmo fato, e perguntar duas vezes confundia (crítica de 2026-12-05).
export function dasStart(settings) {
    return settings?.dasStart || settings?.meiOpened || null
}

export function dasRows(settings, today) {
    const start = dasStart(settings)
    if (!/^\d{4}-\d{2}$/.test(start || '')) return []
    const current = today.slice(0, 7)
    const rows = []
    for (let month = start; month <= current && rows.length < 240; month = nextMonth(month)) {
        const due = dueDate(month)
        const paidOn = settings.dasPaid?.[month] || null
        const state = paidOn ? 'pago' : today > due ? 'atrasado' : 'a-vencer'
        rows.push({ month, label: monthLabel(month), due, paidOn, state })
    }
    return rows.reverse()
}

export function dasSummary(rows) {
    const late = rows.filter((row) => row.state === 'atrasado')
    const next = rows.filter((row) => row.state === 'a-vencer').sort((a, b) => a.due.localeCompare(b.due))[0] || null
    return { late: late.length, oldestLate: late.length ? late[late.length - 1] : null, next }
}

export function filterRows(rows, filter) {
    if (filter === 'todos') return rows
    return rows.filter((row) => row.state === filter)
}

// Para a tela: o que falta pagar (atrasados do mais antigo ao mais novo, depois os que ainda vão vencer) e o que já foi pago.
export function dasGroups(rows) {
    const toPay = rows.filter((row) => row.state !== 'pago').sort((a, b) => a.due.localeCompare(b.due))
    const paid = rows.filter((row) => row.state === 'pago')
    return { toPay, paid, late: toPay.filter((row) => row.state === 'atrasado') }
}

// Marca vários meses como pagos de uma vez, cada um na data do próprio vencimento (a pessoa já pagou antes de usar o app).
export function markPaidAll(dasPaid, rows) {
    const next = { ...dasPaid }
    rows.forEach((row) => { next[row.month] = row.due })
    return next
}

// Meses que a pessoa pode escolher como início: os últimos 5 anos até o mês de hoje.
export function startOptions(today) {
    const options = []
    let [y, m] = today.slice(0, 7).split('-').map(Number)
    for (let i = 0; i < 60; i += 1) {
        const key = `${y}-${String(m).padStart(2, '0')}`
        options.push({ value: key, label: monthLabel(key) })
        m -= 1
        if (m === 0) { m = 12; y -= 1 }
    }
    return options
}

// Avisos (RF-53 deixa neutro na tela bloqueada): véspera e dia do vencimento, e "atrasado" por 3 dias.
export function dasAlerts(settings, today, addDays, formatDate) {
    return dasRows(settings, today)
        .filter((row) => row.state !== 'pago' && row.due >= addDays(today, -3) && row.due <= addDays(today, 7))
        .flatMap((row) => [
            { id: `das-${row.month}`, from: addDays(row.due, -1), until: row.due, title: `DAS de ${row.label} vence em ${formatDate(row.due)}`, body: 'Pague no Portal do Empreendedor e marque "Já paguei" no Budget App.' },
            { id: `das-atrasado-${row.month}`, from: addDays(row.due, 1), until: addDays(row.due, 3), title: `DAS de ${row.label} atrasado`, body: 'Venceu no dia 20. Gere a guia atualizada no Portal do Empreendedor.' }
        ])
}
