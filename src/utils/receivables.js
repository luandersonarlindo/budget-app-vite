import { formatCurrency } from './formatters'
import { formatDate } from './dates'

// Receita "a receber" = venda fiado. Receitas antigas (sem status) contam como recebidas.
export function isReceivable(income) {
    return income?.status === 'a_receber'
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
    const texto = `Oi${nome ? `, ${nome}` : ''}! Tudo bem? Passando pra lembrar do valor de ${formatCurrency(Number(income.value) || 0)} referente a ${income.description}${quando}. Pode ser por Pix. Obrigado(a)!`

    let digits = String(income.phone || '').replace(/\D/g, '')
    if (digits.length === 10 || digits.length === 11) digits = `55${digits}`

    return `https://wa.me/${digits}?text=${encodeURIComponent(texto)}`
}
