// Estado de um gasto em palavra fixa (docs/DESIGN.md: "Paga, Falta pagar, Vencida").
// O status guardado continua 'pago' | 'pendente' | 'nao_pago'; "Vencida" vem da data.
export function expenseState(expense, today) {
    const status = expense?.status || 'pendente'
    if (status === 'pago') return 'paga'
    if (status === 'nao_pago') return 'cancelada'
    return expense?.date && expense.date < today ? 'vencida' : 'falta'
}

export const STATE_WORDS = {
    paga: 'Paga',
    falta: 'Falta pagar',
    vencida: 'Vencida',
    cancelada: 'Cancelada (não conta)',
    // Vendas do negócio (fiado): a mesma gramática, do lado de quem recebe.
    recebida: 'Recebida',
    receber: 'Falta receber'
}
