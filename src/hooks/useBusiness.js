import { useEffect, useState } from 'react'
import { newId } from '../utils/id'
import { onDataReplaced } from '../utils/dataEvents'

function useBusiness() {
    const [periods, setPeriods] = useState(() => {
        const data = localStorage.getItem('businessPeriods')
        return data ? JSON.parse(data) : []
    })

    useEffect(() => {
        localStorage.setItem('businessPeriods', JSON.stringify(periods))
    }, [periods])

    useEffect(() => onDataReplaced(() => {
        const data = localStorage.getItem('businessPeriods')
        setPeriods(data ? JSON.parse(data) : [])
    }), [])

    function addPeriod(name) {
        const newPeriod = {
            id: newId(),
            name,
            incomes: [],
            expenses: []
        }
        setPeriods([...periods, newPeriod])
    }

    function copyPeriod(periodId, newName) {
        const original = periods.find(period => period.id === periodId)
        if (!original) return

        const copia = {
            ...original,
            id: newId(),
            name: newName || `${original.name} (cópia)`,
            incomes: original.incomes.map(income => ({ ...income, id: newId() })),
            expenses: original.expenses.map(expense => ({ ...expense, id: newId() }))
        }

        setPeriods([...periods, copia])
    }

    function updatePeriod(periodId, updatedPeriod) {
        setPeriods(periods.map(period =>
            period.id === periodId
                ? { ...period, ...updatedPeriod, id: period.id }
                : period
        ))
    }

    function removePeriod(periodId) {
        setPeriods(periods.filter(period => period.id !== periodId))
    }

    // Campos extras (forma de pagamento, etiqueta, custo) passam junto.
    function buildIncome(income) {
        return {
            description: '',
            value: 0,
            date: null,
            status: 'recebido',
            customer: '',
            phone: '',
            ...income,
            id: income.id || newId()
        }
    }

    function addIncome(periodId, income) {
        addIncomes(periodId, [income])
    }

    // Várias de uma vez ("Fechar o dia"), numa atualização só: chamar addIncome em sequência perderia as anteriores.
    function addIncomes(periodId, incomes) {
        const created = incomes.map(buildIncome)
        setPeriods((current) => current.map(period =>
            period.id === periodId
                ? { ...period, incomes: [...period.incomes, ...created] }
                : period
        ))
    }

    function updateIncome(periodId, incomeId, updatedIncome) {
        setPeriods(periods.map(period =>
            period.id === periodId
                ? {
                    ...period,
                    incomes: period.incomes.map(income =>
                        income.id === incomeId
                            ? { ...income, ...updatedIncome, id: income.id }
                            : income
                    )
                }
                : period
        ))
    }

    // Atualização em função do estado atual: o "Desfazer" chama isto depois de outras mudanças.
    function removeIncome(periodId, incomeId) {
        setPeriods((current) => current.map(period =>
            period.id === periodId
                ? { ...period, incomes: period.incomes.filter(income => income.id !== incomeId) }
                : period
        ))
    }

    function addExpense(periodId, expense) {
        const newExpense = {
            description: '',
            value: 0,
            date: null,
            ...expense,
            id: expense.id || newId()
        }
        setPeriods((current) => current.map(period =>
            period.id === periodId
                ? { ...period, expenses: [...period.expenses, newExpense] }
                : period
        ))
    }

    function updateExpense(periodId, expenseId, updatedExpense) {
        setPeriods(periods.map(period =>
            period.id === periodId
                ? {
                    ...period,
                    expenses: period.expenses.map(expense =>
                        expense.id === expenseId
                            ? { ...expense, ...updatedExpense, id: expense.id }
                            : expense
                    )
                }
                : period
        ))
    }

    function removeExpense(periodId, expenseId) {
        setPeriods((current) => current.map(period =>
            period.id === periodId
                ? { ...period, expenses: period.expenses.filter(expense => expense.id !== expenseId) }
                : period
        ))
    }

    return {
        periods,
        setPeriods,
        addPeriod,
        copyPeriod,
        updatePeriod,
        removePeriod,
        addIncome,
        addIncomes,
        updateIncome,
        removeIncome,
        addExpense,
        updateExpense,
        removeExpense
    }
}

export default useBusiness
