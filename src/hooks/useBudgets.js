import { useEffect, useState } from 'react'
import { renameLegacyCategory } from '../utils/defaultCategories'
import { planAutoMonth } from '../utils/autoMonth'
import { addMonthsKey, budgetMonth } from '../utils/months'
import { newId } from '../utils/id'
import { onDataReplaced } from '../utils/dataEvents'
import { readStoredJSON, writeJSON } from '../utils/storage'
import { carriesOver, carryExpense, normalizeInstallment } from '../utils/installments'

// Contas fixas ou parcelas que continuam no mês seguinte (RF-15).
export function hasRecurringExpenses(budget) {
    return (budget?.categories || []).some((category) =>
        (category.expenses || []).some(carriesOver)
    )
}

function normalizeBudgets(rawBudgets) {
    if (!Array.isArray(rawBudgets)) return []

    return rawBudgets.map((budget) => {
        const normalizedCategories = (budget?.categories || []).map((category) => {
            const normalizedExpenses = (category?.expenses || []).map((expense) => ({
                ...expense,
                id: expense?.id || newId()
            }))

            return renameLegacyCategory({
                ...category,
                id: category?.id || newId(),
                expenses: normalizedExpenses
            })
        })

        return {
            ...budget,
            id: budget?.id || newId(),
            categories: normalizedCategories
        }
    })
}

function useBudgets() {
    // Carrega e, se for o primeiro acesso de um mês novo, já cria o mês com as contas fixas (RF-11).
    const [initial] = useState(() => {
        const loaded = normalizeBudgets(readStoredJSON('budgets', []))
        const auto = planAutoMonth(loaded)
        return auto ? { budgets: [...loaded, auto.budget], autoMonth: auto } : { budgets: loaded, autoMonth: null }
    })
    const [budgets, setBudgets] = useState(initial.budgets)

    useEffect(() => {
        const stored = readStoredJSON('budgets', undefined)
        if (stored === undefined) return

        writeJSON('budgets', normalizeBudgets(stored))
    }, [])

    // A sincronização trocou os dados do aparelho: relê.
    useEffect(() => onDataReplaced(() => {
        setBudgets(normalizeBudgets(readStoredJSON('budgets', [])))
    }), [])

    const addBudget = (budget) => {
        setBudgets((prev) => [...prev, budget])
    }

    const updateBudget = (budgetId, budget) => {
        setBudgets((prev) => prev.map((item) => (item.id === budgetId ? budget : item)))
    }

    // Muda só alguns campos do mês (ex.: a divisão de contas, RF-19).
    const patchBudget = (budgetId, patch) => {
        setBudgets((prev) => prev.map((item) => (item.id === budgetId ? { ...item, ...patch } : item)))
    }

    const removeBudget = (budgetId) => {
        setBudgets((prev) => prev.filter((budget) => budget.id !== budgetId))
    }

    const copyBudget = (budgetId, newName, newValue) => {
        const original = budgets.find((b) => b.id === budgetId)
        if (!original) return

        // Com contas fixas: a cópia vira o mês seguinte (só fixas, pendentes, data +1 mês).
        // Sem contas fixas (orçamentos antigos): copia tudo como antes.
        const fixedOnly = hasRecurringExpenses(original)
        const originalMonth = budgetMonth(original)

        const copy = {
            ...original,
            id: newId(),
            name: newName || `${original.name} (cópia)`,
            value: newValue ?? original.value,
            month: originalMonth ? addMonthsKey(originalMonth, 1) : undefined,
            categories: (original.categories || []).map((category) => ({
                ...category,
                expenses: fixedOnly
                    ? (category.expenses || []).map((expense) => carryExpense(expense, 1)).filter(Boolean)
                    : (category.expenses || []).map((expense) => ({ ...expense, id: newId() }))
            }))
        }

        setBudgets((prev) => [...prev, copy])
    }

    const addExpense = (budgetId, categoryId, expense) => {
        const expenseToAdd = {
            id: expense?.id || newId(),
            description: expense?.description ?? '',
            value: Number(expense?.value) || 0,
            date: expense?.date ?? null,
            recurring: Boolean(expense?.recurring),
            installment: normalizeInstallment(expense?.installment),
            status: expense?.status ?? 'pendente',
            // Casa dividida (passo 8): o espaço em que o gasto é "Dividido"; sem o campo, é "Só meu".
            ...(expense?.shared ? { shared: expense.shared } : {}),
            // RF-18: ajudei / emprestei (household.js).
            ...(expense?.lent ? { lent: expense.lent } : {})
        }

        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id !== categoryId) return category
                        return {
                            ...category,
                            expenses: [...(category.expenses || []), expenseToAdd]
                        }
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    // Várias despesas de uma vez (importação de extrato), numa única atualização de estado.
    const addExpenses = (budgetId, categoryId, expenses) => {
        const toAdd = expenses.map((expense) => ({
            id: newId(),
            description: expense.description ?? '',
            value: Number(expense.value) || 0,
            date: expense.date ?? null,
            recurring: false,
            installment: normalizeInstallment(expense.installment),
            status: expense.status ?? 'pago'
        }))

        setBudgets((prev) => prev.map((budget) => {
            if (budget.id !== budgetId) return budget
            return {
                ...budget,
                categories: (budget.categories || []).map((category) => (
                    category.id === categoryId
                        ? { ...category, expenses: [...(category.expenses || []), ...toAdd] }
                        : category
                ))
            }
        }))
    }

    const updateExpense = (budgetId, categoryId, expenseId, expense) => {
        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id !== categoryId) return category

                        return {
                            ...category,
                            expenses: (category.expenses || []).map((item) => {
                                if (item.id !== expenseId) return item
                                return {
                                    ...item,
                                    ...expense,
                                    id: item.id
                                }
                            })
                        }
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    const removeExpense = (budgetId, categoryId, expenseId) => {
        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id !== categoryId) return category
                        return {
                            ...category,
                            expenses: (category.expenses || []).filter((exp) => exp.id !== expenseId)
                        }
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    const moveExpense = (budgetId, fromCategoryId, expenseId, toCategoryId) => {
        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const fromCategory = budget.categories?.find((c) => c.id === fromCategoryId)
                const expenseToMove = fromCategory?.expenses?.find((e) => e.id === expenseId)
                if (!expenseToMove) return budget

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id === fromCategoryId) {
                            return {
                                ...category,
                                expenses: (category.expenses || []).filter((exp) => exp.id !== expenseId)
                            }
                        }

                        if (category.id === toCategoryId) {
                            return {
                                ...category,
                                expenses: [...(category.expenses || []), expenseToMove]
                            }
                        }

                        return category
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    const moveAndUpdateExpense = (budgetId, fromCategoryId, expenseId, toCategoryId, expense) => {
        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const fromCategory = budget.categories?.find((c) => c.id === fromCategoryId)
                const currentExpense = fromCategory?.expenses?.find((e) => e.id === expenseId)
                if (!currentExpense) return budget

                const updatedExpense = {
                    ...currentExpense,
                    ...expense,
                    id: currentExpense.id
                }

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id === fromCategoryId) {
                            return {
                                ...category,
                                expenses: (category.expenses || []).filter((exp) => exp.id !== expenseId)
                            }
                        }

                        if (category.id === toCategoryId) {
                            return {
                                ...category,
                                expenses: [...(category.expenses || []), updatedExpense]
                            }
                        }

                        return category
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    // Várias contas numa atualização só ("Paguei as vencidas"): chamar updateExpenseStatus em sequência perderia as anteriores.
    const updateExpensesStatus = (budgetId, items, status) => {
        const keys = new Set(items.map((item) => `${item.categoryId}:${item.id}`))
        let updatedBudget = null
        setBudgets((prev) => prev.map((budget) => {
            if (budget.id !== budgetId) return budget
            const nextBudget = {
                ...budget,
                categories: (budget.categories || []).map((category) => ({
                    ...category,
                    expenses: (category.expenses || []).map((item) => (keys.has(`${category.id}:${item.id}`) ? { ...item, status } : item))
                }))
            }
            updatedBudget = nextBudget
            return nextBudget
        }))
        return updatedBudget
    }

    const updateExpenseStatus = (budgetId, categoryId, expenseId, status) => {
        let updatedBudget = null
        setBudgets((prev) => {
            const next = prev.map((budget) => {
                if (budget.id !== budgetId) return budget

                const nextBudget = {
                    ...budget,
                    categories: (budget.categories || []).map((category) => {
                        if (category.id !== categoryId) return category

                        return {
                            ...category,
                            expenses: (category.expenses || []).map((item) => {
                                if (item.id !== expenseId) return item
                                return { ...item, status }
                            })
                        }
                    })
                }

                updatedBudget = nextBudget
                return nextBudget
            })

            return next
        })

        return updatedBudget
    }

    useEffect(() => {
        writeJSON('budgets', budgets)
    }, [budgets])

    return {
        budgets,
        autoMonth: initial.autoMonth,
        setBudgets,
        addBudget,
        updateBudget,
        patchBudget,
        removeBudget,
        copyBudget,
        addExpense,
        addExpenses,
        updateExpense,
        removeExpense,
        moveExpense,
        moveAndUpdateExpense,
        updateExpenseStatus,
        updateExpensesStatus
    }
}

export default useBudgets
