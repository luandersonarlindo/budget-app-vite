import { formatCurrency } from './formatters'
import { formatDate } from './dates'

// Receita "a receber" = venda fiado. Receitas antigas (sem status) contam como recebidas.
export function isReceivable(income) {
    return income?.status === 'a_receber'
}

const round = (n) => Math.round(n * 100) / 100

// Fiado pago em partes (RF-61): cada parte fica em income.payments [{ date, value }].
// Serve também para encomenda com sinal: o sinal é a primeira parte.
export function paidPart(income) {
    if (!isReceivable(income)) return Number(income?.value) || 0
    const paid = (income.payments || []).reduce((acc, p) => acc + (Number(p.value) || 0), 0)
    return round(Math.min(paid, Number(income.value) || 0))
}

export function remainingOf(income) {
    if (!isReceivable(income)) return 0
    return round(Math.max(0, (Number(income.value) || 0) - paidPart(income)))
}

// Recebeu uma parte: guarda a parte e, se quitou, a venda passa a "recebido".
export function receivePart(income, value, date) {
    const part = round(Math.min(Number(value) || 0, remainingOf(income)))
    if (!(part > 0)) return null
    const payments = [...(income.payments || []), { date, value: part }]
    const done = round((Number(income.value) || 0) - payments.reduce((acc, p) => acc + p.value, 0)) <= 0
    return { payments, status: done ? 'recebido' : 'a_receber' }
}

export function sumRemaining(items) {
    return round((items || []).reduce((acc, item) => acc + remainingOf(item), 0))
}

// Todas as vendas fiado de todos os períodos, da mais antiga para a mais nova.
export function listReceivables(periods) {
    return (periods || [])
        .flatMap((period) => (period.incomes || [])
            .filter(isReceivable)
            .map((income) => ({ ...income, periodId: period.id, periodName: period.name })))
        .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
}

export function sumValues(items) {
    return items.reduce((acc, item) => acc + (Number(item.value) || 0), 0)
}

// Link wa.me: com telefone abre a conversa direto; sem telefone, o WhatsApp pede para escolher o contato.
export function whatsappChargeLink(income) {
    const nome = income.customer?.trim()
    const quando = income.date ? ` do dia ${formatDate(income.date)}` : ''
    const texto = `Oi${nome ? `, ${nome}` : ''}! Tudo bem? Passando pra lembrar do valor de ${formatCurrency(isReceivable(income) ? remainingOf(income) : Number(income.value) || 0)} referente a ${income.description}${quando}. Pode ser por Pix. Obrigado(a)!`

    let digits = String(income.phone || '').replace(/\D/g, '')
    if (digits.length === 10 || digits.length === 11) digits = `55${digits}`

    return `https://wa.me/${digits}?text=${encodeURIComponent(texto)}`
}
