/**
 * Regra central de quais despesas entram no cálculo de "gasto".
 * Despesas com status 'nao_pago' (Cancelado) são ignoradas.
 * 'pendente' e 'pago' contam normalmente.
 */
export function isExpenseCounted(expense) {
    return expense.status !== 'nao_pago'
}

/**
 * Soma o valor das despesas "ativas" (não canceladas) de uma lista.
 */
/**
 * Situação das contas de um orçamento para o painel "Contas a pagar".
 * - vencidas: pendentes com data antes de hoje
 * - proximas: pendentes com data de hoje até `dias` dias à frente
 * - sobra: valor do orçamento menos tudo que conta como gasto (pago + pendente)
 * Datas são texto 'AAAA-MM-DD', então comparar como texto funciona.
 */
export function getBillsSummary(budget, today, dias = 7) {
    // Cada conta leva o id do tipo, para a tela poder marcar "Paguei" direto daqui.
    const expenses = (budget?.categories || []).flatMap((category) => (category.expenses || []).map((expense) => ({ ...expense, categoryId: category.id })))
    const pendentes = expenses.filter((expense) => (expense.status || 'pendente') === 'pendente')

    const limite = addDaysISO(today, dias)
    const comData = pendentes.filter((expense) => expense.date).sort((a, b) => a.date.localeCompare(b.date))

    const sum = (list) => list.reduce((acc, expense) => acc + (Number(expense.value) || 0), 0)

    return {
        vencidas: comData.filter((expense) => expense.date < today),
        proximas: comData.filter((expense) => expense.date >= today && expense.date <= limite),
        depois: [...comData.filter((expense) => expense.date > limite), ...pendentes.filter((expense) => !expense.date)],
        aPagar: sum(pendentes),
        quantidadeAPagar: pendentes.length,
        sobra: (Number(budget?.value) || 0) - calculateTotalSpent(expenses)
    }
}

function addDaysISO(iso, dias) {
    const [year, month, day] = iso.split('-').map(Number)
    const date = new Date(year, month - 1, day + dias)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function calculateTotalSpent(expenses) {
    return (expenses || [])
        .filter(isExpenseCounted)
        .reduce((acc, exp) => acc + (Number(exp.value) || 0), 0)
}