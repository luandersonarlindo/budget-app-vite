import { useState } from 'react'
import useBackSteps from '../hooks/useBackSteps'
import BudgetListView from './budget/BudgetListView'
import BudgetDetailView from './budget/BudgetDetailView'
import BudgetDialogs from './budget/BudgetDialogs'
import { todayISO } from '../utils/dates'
import CategoryManagerView from './budget/CategoryManagerView'
import FirstMonth from './budget/FirstMonth'
import MonthPortrait from './budget/MonthPortrait'
import { markPortraitSeen, portraitToShow } from '../utils/habit'
import { DEFAULT_CATEGORIES } from '../utils/defaultCategories'
import { monthName } from '../utils/months'
import { Button } from './ui/button'
import useBudgets from '../hooks/useBudgets'
import useCategories from '../hooks/useCategories'
import { newId } from '../utils/id'
import { homeSpace, useSpaces } from '../utils/spaces'

function BudgetModule() {
    const {
        budgets,
        autoMonth,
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
    } = useBudgets()

    const {
        categories,
        addCategory,
        updateCategory,
        removeCategory
    } = useCategories()

    const [tela, setTela] = useState('lista')

    // Abre direto o mês recém-criado (RF-03): "Ver despesas" era invisível no primeiro uso.
    function openBudget(budget) {
        setSelectedBudget(budget)
        setSelectedBudgetId(budget.id)
        setTela('despesas')
    }

    const home = homeSpace(useSpaces().list)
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
    const [autoMonthNotice, setAutoMonthNotice] = useState(autoMonth)
    const [, setPortraitClosed] = useState(0)
    const portrait = portraitToShow(budgets, todayISO())

    // Formulários abrem num diálogo por cima da tela de onde vieram (docs/DESIGN.md, etapa 3).
    const base = { formulario: 'lista', formularioDespesa: 'despesas', importarExtrato: 'despesas', formularioCategoria: 'categorias' }[tela] || tela
    // Botão Voltar do celular: formulário → tela de baixo → lista.
    useBackSteps(tela === 'lista' ? 0 : tela !== base && base !== 'lista' ? 2 : 1, () => setTela(tela !== base ? base : 'lista'))

    return (
        <div>
            {base === 'lista' && autoMonthNotice && (
                <div role="status" className="mb-4 flex flex-col gap-3 rounded-md border border-destaque-borda bg-destaque-suave p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-medium">
                        {monthName(autoMonthNotice.budget.month)} começou: {autoMonthNotice.fixedCount} conta{autoMonthNotice.fixedCount !== 1 ? 's' : ''} fixa{autoMonthNotice.fixedCount !== 1 ? 's' : ''} ou parcela{autoMonthNotice.fixedCount !== 1 ? 's' : ''} já {autoMonthNotice.fixedCount !== 1 ? 'estão' : 'está'} aí.
                    </p>
                    <div className="flex gap-2">
                        <Button onClick={() => {
                            const budget = budgets.find((item) => item.id === autoMonthNotice.budget.id)
                            setAutoMonthNotice(null)
                            if (budget) openBudget(budget)
                        }}>
                            Abrir o mês
                        </Button>
                        <Button variant="ghost" onClick={() => setAutoMonthNotice(null)}>Fechar</Button>
                    </div>
                </div>
            )}

            {base === 'lista' && portrait && (
                <MonthPortrait portrait={portrait} onClose={() => { markPortraitSeen(portrait.month); setPortraitClosed((n) => n + 1) }} />
            )}

            {base === 'lista' && budgets.length === 0 && (
                <FirstMonth
                    onDetailed={() => setTela('formulario')}
                    onCreate={({ name, value, month }) => {
                        const budget = {
                            id: newId(),
                            name,
                            value,
                            month,
                            categories: DEFAULT_CATEGORIES.map((category) => ({
                                ...category,
                                percent: category.defaultPercent,
                                expenses: []
                            }))
                        }
                        addBudget(budget)
                        openBudget(budget)
                    }}
                />
            )}

            {base === 'lista' && budgets.length > 0 && (
                <BudgetListView
                    budgets={budgets}
                    onNewBudget={() => setTela('formulario')}
                    onManageCategories={() => setTela('categorias')}
                    onSelectBudget={openBudget}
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

            {base === 'despesas' && selectedBudget && (
                <BudgetDetailView
                    budget={budgets.find((budget) => budget.id === selectedBudgetId) || selectedBudget}
                    onImportStatement={() => setTela('importarExtrato')}
                    onChangeIncome={(patch) => patchBudget(selectedBudgetId, patch)}
                    budgets={budgets}
                    onQuickAdd={(categoryId, { description, value, installment, date }) => {
                        const id = newId()
                        addExpense(selectedBudgetId, categoryId, { id, description, value, installment, date: date || todayISO(), status: 'pago' })
                        return () => removeExpense(selectedBudgetId, categoryId, id)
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
                    onUpdateManyStatus={(items, status) => {
                        const updatedBudget = updateExpensesStatus(selectedBudgetId, items, status)
                        if (updatedBudget) setSelectedBudget(updatedBudget)
                    }}
                    onClearError={() => setExpenseError(null)}
                />
            )}

            {base === 'categorias' && (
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
                            setCategoryError(`O tipo de gasto "${category.name}" está em uso em um ou mais meses e não pode ser apagado.`)
                        } else {
                            setCategoryToRemove(category)
                        }
                    }}
                    onClearError={() => setCategoryError(null)}
                />
            )}

            <BudgetDialogs
                tela={tela}
                setTela={setTela}
                budgets={budgets}
                categories={categories}
                home={home}
                openBudget={openBudget}
                selectedBudget={selectedBudget}
                setSelectedBudget={setSelectedBudget}
                selectedBudgetId={selectedBudgetId}
                setSelectedBudgetId={setSelectedBudgetId}
                budgetToEdit={budgetToEdit}
                setBudgetToEdit={setBudgetToEdit}
                editBudgetId={editBudgetId}
                setEditBudgetId={setEditBudgetId}
                expenseToEdit={expenseToEdit}
                setExpenseToEdit={setExpenseToEdit}
                editCategoryId={editCategoryId}
                setEditCategoryId={setEditCategoryId}
                editExpenseId={editExpenseId}
                setEditExpenseId={setEditExpenseId}
                categoryToEdit={categoryToEdit}
                setCategoryToEdit={setCategoryToEdit}
                categoryEditId={categoryEditId}
                setCategoryEditId={setCategoryEditId}
                budgetToRemove={budgetToRemove}
                setBudgetToRemove={setBudgetToRemove}
                expenseToRemove={expenseToRemove}
                setExpenseToRemove={setExpenseToRemove}
                categoryToRemove={categoryToRemove}
                setCategoryToRemove={setCategoryToRemove}
                copyTarget={copyTarget}
                setCopyTarget={setCopyTarget}
                actions={{ addBudget, updateBudget, removeBudget, copyBudget, addExpense, addExpenses, updateExpense, removeExpense, moveAndUpdateExpense, addCategory, updateCategory, removeCategory }}
            />
        </div>
    )
}

export default BudgetModule