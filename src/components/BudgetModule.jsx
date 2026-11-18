import { useState } from 'react'
import BudgetForm from './BudgetForm'
import ExpenseForm from './ExpenseForm'
import CategoryForm from './CategoryForm'
import ConfirmDialog from './ui/confirm-dialog'
import CopyDialog from './ui/copy-dialog'
import BudgetListView from './budget/BudgetListView'
import BudgetDetailView from './budget/BudgetDetailView'
import StatementImport from './budget/StatementImport'
import { todayISO } from '../utils/dates'
import CategoryManagerView from './budget/CategoryManagerView'
import useBudgets, { hasRecurringExpenses } from '../hooks/useBudgets'
import useCategories from '../hooks/useCategories'
import { exportJSON, exportCSVBudgets, importJSON } from '../utils/exportImport'

function BudgetModule() {
    const {
        budgets,
        addBudget,
        updateBudget,
        removeBudget,
        copyBudget,
        addExpense,
        addExpenses,
        updateExpense,
        removeExpense,
        moveExpense,
        moveAndUpdateExpense,
        updateExpenseStatus
    } = useBudgets()

    const {
        categories,
        addCategory,
        updateCategory,
        removeCategory
    } = useCategories()

    const [tela, setTela] = useState('lista')

    const [selectedBudget, setSelectedBudget] = useState(null)
    const [selectedBudgetId, setSelectedBudgetId] = useState(null)
    const [budgetToEdit, setBudgetToEdit] = useState(null)
    const [editBudgetId, setEditBudgetId] = useState(null)

    const [expenseToEdit, setExpenseToEdit] = useState(null)
    const [editCategoryId, setEditCategoryId] = useState(null)
    const [editExpenseId, setEditExpenseId] = useState(null)

    const [categoryToEdit, setCategoryToEdit] = useState(null)
    const [categoryEditId, setCategoryEditId] = useState(null)

    const [budgetToRemove, setBudgetToRemove] = useState(null)
    const [expenseToRemove, setExpenseToRemove] = useState(null)
    const [categoryToRemove, setCategoryToRemove] = useState(null)
    const [copyTarget, setCopyTarget] = useState(null)

    const [expenseError, setExpenseError] = useState(null)
    const [categoryError, setCategoryError] = useState(null)

    return (
        <div>
            {tela === 'lista' && (
                <BudgetListView
                    budgets={budgets}
                    onNewBudget={() => setTela('formulario')}
                    onManageCategories={() => setTela('categorias')}
                    onExportJSON={() => exportJSON(budgets, 'orcamentos.json')}
                    onExportCSV={() => exportCSVBudgets(budgets, 'orcamentos.csv')}
                    onImportJSON={async (file) => {
                        try {
                            const data = await importJSON(file)
                            if (Array.isArray(data)) {
                                data.forEach(b => addBudget({
                                    ...b,
                                    id: crypto.randomUUID(),
                                    categories: (b.categories || []).map(cat => ({
                                        ...cat,
                                        id: crypto.randomUUID(),
                                        expenses: (cat.expenses || []).map(exp => ({
                                            ...exp,
                                            id: crypto.randomUUID()
                                        }))
                                    }))
                                }))
                            }
                        } catch (e) {
                            alert(e.message)
                        }
                    }}
                    onSelectBudget={(budget) => {
                        setSelectedBudget(budget)
                        setSelectedBudgetId(budget.id)
                        setTela('despesas')
                    }}
                    onDeleteBudget={(budgetId) => setBudgetToRemove(budgets.find((budget) => budget.id === budgetId) || null)}
                    onEditBudget={(budgetId) => {
                        const budget = budgets.find((item) => item.id === budgetId) || null
                        setBudgetToEdit(budget)
                        setEditBudgetId(budgetId)
                        setTela('formulario')
                    }}
                    onCopyBudget={(budgetId) => {
                        const budget = budgets.find((item) => item.id === budgetId) || null
                        setCopyTarget(budget)
                    }}
                />
            )}

            {tela === 'formulario' && (
                <BudgetForm
                    availableCategories={categories}
                    budgetToEdit={budgetToEdit}
                    onCancel={() => {
                        setBudgetToEdit(null)
                        setEditBudgetId(null)
                        setTela('lista')
                    }}
                    onSave={(newBudget) => {
                        if (budgetToEdit) {
                            updateBudget(editBudgetId, newBudget)
                            if (selectedBudgetId === editBudgetId) {
                                setSelectedBudget(newBudget)
                            }
                        } else {
                            addBudget(newBudget)
                        }
                        setBudgetToEdit(null)
                        setEditBudgetId(null)
                        setTela('lista')
                    }}
                />
            )}

            {tela === 'importarExtrato' && selectedBudget && (
                <StatementImport
                    budget={budgets.find((budget) => budget.id === selectedBudgetId) || selectedBudget}
                    onCancel={() => setTela('despesas')}
                    onImport={(categoryId, expenses) => {
                        addExpenses(selectedBudgetId, categoryId, expenses)
                        setTela('despesas')
                    }}
                />
            )}

            {tela === 'despesas' && selectedBudget && (
                <BudgetDetailView
                    budget={budgets.find((budget) => budget.id === selectedBudgetId) || selectedBudget}
                    onImportStatement={() => setTela('importarExtrato')}
                    onQuickAdd={(categoryId, { description, value }) => {
                        addExpenses(selectedBudgetId, categoryId, [{ description, value, date: todayISO(), status: 'pago' }])
                    }}
                    expenseError={expenseError}
                    onBack={() => setTela('lista')}
                    onAddExpense={() => setTela('formularioDespesa')}
                    onEditExpense={(categoryId, expenseId, expense) => {
                        setExpenseToEdit({ ...expense, categoryId })
                        setEditCategoryId(categoryId)
                        setEditExpenseId(expenseId)
                        setTela('formularioDespesa')
                    }}
                    onDeleteExpense={(categoryId, expenseId, description) => {
                        setExpenseToRemove({ categoryId, expenseId, description })
                    }}
                    onMoveExpense={(fromCategoryId, expenseId, toCategoryId) => {
                        const updatedBudget = moveExpense(selectedBudgetId, fromCategoryId, expenseId, toCategoryId)
                        if (updatedBudget) setSelectedBudget(updatedBudget)
                    }}
                    onUpdateStatus={(categoryId, expenseId, status) => {
                        const updatedBudget = updateExpenseStatus(selectedBudgetId, categoryId, expenseId, status)
                        if (updatedBudget) setSelectedBudget(updatedBudget)
                    }}
                    onClearError={() => setExpenseError(null)}
                />
            )}

            {tela === 'formularioDespesa' && (
                <ExpenseForm
                    expenseToEdit={expenseToEdit}
                    budget={selectedBudget}
                    onCancel={() => {
                        setExpenseToEdit(null)
                        setEditCategoryId(null)
                        setEditExpenseId(null)
                        setTela('despesas')
                    }}
                    onSave={({ categoryId, expense }) => {
                        let updatedBudget
                        if (expenseToEdit) {
                            if (categoryId !== editCategoryId) {
                                updatedBudget = moveAndUpdateExpense(
                                    selectedBudgetId,
                                    editCategoryId,
                                    editExpenseId,
                                    categoryId,
                                    expense
                                )
                            } else {
                                updatedBudget = updateExpense(selectedBudgetId, editCategoryId, editExpenseId, expense)
                            }
                        } else {
                            updatedBudget = addExpense(selectedBudgetId, categoryId, expense)
                        }

                        if (updatedBudget) setSelectedBudget(updatedBudget)
                        setExpenseToEdit(null)
                        setEditCategoryId(null)
                        setEditExpenseId(null)
                        setTela('despesas')
                    }}
                />
            )}

            {tela === 'categorias' && (
                <CategoryManagerView
                    categories={categories}
                    categoryError={categoryError}
                    onBack={() => {
                        setTela('lista')
                        setCategoryToEdit(null)
                        setCategoryEditId(null)
                    }}
                    onAddCategory={() => setTela('formularioCategoria')}
                    onEditCategory={(category) => {
                        setCategoryToEdit(category)
                        setCategoryEditId(category.id)
                        setTela('formularioCategoria')
                    }}
                    onDeleteCategory={(category) => {
                        const emUso = budgets.some((budget) =>
                            (budget.categories || []).some((budgetCategory) => budgetCategory.id === category.id)
                        )

                        if (emUso) {
                            setCategoryError(`A categoria "${category.name}" está em uso em um ou mais orçamentos e não pode ser removida.`)
                        } else {
                            setCategoryToRemove(category)
                        }
                    }}
                    onClearError={() => setCategoryError(null)}
                />
            )}

            {tela === 'formularioCategoria' && (
                <CategoryForm
                    categoryToEdit={categoryToEdit}
                    onCancel={() => {
                        setCategoryToEdit(null)
                        setCategoryEditId(null)
                        setTela('categorias')
                    }}
                    onSave={(newCategory) => {
                        if (categoryEditId !== null) {
                            updateCategory(categoryEditId, newCategory)
                        } else {
                            addCategory(newCategory)
                        }
                        setCategoryToEdit(null)
                        setCategoryEditId(null)
                        setTela('categorias')
                    }}
                />
            )}

            {budgetToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover orçamento"
                    description={`Tem certeza que deseja remover "${budgetToRemove.name}"?`}
                    onCancel={() => setBudgetToRemove(null)}
                    onConfirm={() => {
                        removeBudget(budgetToRemove.id)
                        if (selectedBudgetId === budgetToRemove.id) {
                            setSelectedBudget(null)
                            setSelectedBudgetId(null)
                            setTela('lista')
                        }
                        setBudgetToRemove(null)
                    }}
                />
            )}

            {expenseToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover despesa"
                    description={`Tem certeza que deseja remover "${expenseToRemove.description || 'esta despesa'}"?`}
                    onCancel={() => setExpenseToRemove(null)}
                    onConfirm={() => {
                        const updatedBudget = removeExpense(
                            selectedBudgetId,
                            expenseToRemove.categoryId,
                            expenseToRemove.expenseId
                        )
                        if (updatedBudget) setSelectedBudget(updatedBudget)
                        setExpenseToRemove(null)
                    }}
                />
            )}

            {categoryToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover categoria"
                    description={`Tem certeza que deseja remover "${categoryToRemove.name}"?`}
                    onCancel={() => setCategoryToRemove(null)}
                    onConfirm={() => {
                        removeCategory(categoryToRemove.id)
                        setCategoryToRemove(null)
                    }}
                />
            )}

            {copyTarget && (
                <CopyDialog
                    open={true}
                    title={hasRecurringExpenses(copyTarget) ? 'Criar o mês seguinte' : 'Copiar orçamento'}
                    description={hasRecurringExpenses(copyTarget)
                        ? 'As contas fixas vêm junto, como Pendente e com a data no mês seguinte. Gastos avulsos ficam de fora.'
                        : 'Digite um novo nome para a cópia do orçamento. Dica: marque despesas como "Conta fixa" para que só elas sejam levadas ao mês seguinte.'}
                    initialName={`${copyTarget.name} (cópia)`}
                    initialValue={copyTarget.value ?? ''}
                    showValueField={true}
                    valueLabel="Valor do orçamento"
                    valuePlaceholder="0,00"
                    onCancel={() => setCopyTarget(null)}
                    onConfirm={({ name, value }) => {
                        const parsedValue = Number(value)
                        copyBudget(
                            copyTarget.id,
                            name?.trim() ? name.trim() : `${copyTarget.name} (cópia)`,
                            Number.isNaN(parsedValue) ? copyTarget.value : parsedValue
                        )
                        setCopyTarget(null)
                    }}
                />
            )}
        </div>
    )
}

export default BudgetModule