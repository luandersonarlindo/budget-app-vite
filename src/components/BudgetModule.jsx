import { useState } from 'react'
import ScreenDialog from './patterns/ScreenDialog'
import { toast } from 'sonner'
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
import FirstMonth from './budget/FirstMonth'
import MonthPortrait from './budget/MonthPortrait'
import GoalsView from './budget/GoalsView'
import DebtsView from './budget/DebtsView'
import { markPortraitSeen, portraitToShow } from '../utils/habit'
import { DEFAULT_CATEGORIES } from '../utils/defaultCategories'
import { addMonthsKey, budgetMonth, monthKey, monthLabel, monthName } from '../utils/months'
import { Button } from './ui/button'
import useBudgets, { hasRecurringExpenses } from '../hooks/useBudgets'
import useCategories from '../hooks/useCategories'
import { exportJSON, exportCSVBudgets, importJSON } from '../utils/exportImport'
import { importSummary, mergeImported } from '../utils/importMerge'
import ImportMessage from './ImportMessage'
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
        updateExpenseStatus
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
    const [importMessage, setImportMessage] = useState(null)
    const [autoMonthNotice, setAutoMonthNotice] = useState(autoMonth)
    const [, setPortraitClosed] = useState(0)
    const portrait = portraitToShow(budgets, todayISO())

    // Formulários abrem num diálogo por cima da tela de onde vieram (docs/DESIGN.md, etapa 3).
    const base = { formulario: 'lista', formularioDespesa: 'despesas', importarExtrato: 'despesas', formularioCategoria: 'categorias' }[tela] || tela

    const cancelBudgetForm = () => {
        setBudgetToEdit(null)
        setEditBudgetId(null)
        setTela('lista')
    }
    const cancelExpenseForm = () => {
        setExpenseToEdit(null)
        setEditCategoryId(null)
        setEditExpenseId(null)
        setTela('despesas')
    }
    const cancelCategoryForm = () => {
        setCategoryToEdit(null)
        setCategoryEditId(null)
        setTela('categorias')
    }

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

            {tela === 'metas' && (() => {
                // "Guardei" pode entrar também no mês de hoje, no tipo "Guardar" (ou no primeiro tipo que tiver esse nome).
                const current = budgets.find((budget) => budgetMonth(budget) === monthKey())
                const keep = current?.categories?.find((category) => category.id === 'guardar' || /guardar|reserva/i.test(category.name))
                return (
                    <GoalsView
                        onBack={() => setTela('lista')}
                        canLogInMonth={Boolean(current && keep)}
                        onLogInMonth={(name, value) => {
                            const expenseId = newId()
                            addExpense(current.id, keep.id, { id: expenseId, description: `Meta: ${name}`, value, date: todayISO(), status: 'pago' })
                            return { budgetId: current.id, categoryId: keep.id, expenseId }
                        }}
                        onUnlogInMonth={({ budgetId, categoryId, expenseId }) => removeExpense(budgetId, categoryId, expenseId)}
                    />
                )
            })()}

            {tela === 'dividas' && (() => {
                // "Paguei" pode entrar também no mês de hoje, no tipo "Dívidas e parcelas".
                const current = budgets.find((budget) => budgetMonth(budget) === monthKey())
                const debtType = current?.categories?.find((category) => category.id === 'dividas' || /d[ií]vida|parcela/i.test(category.name))
                return (
                    <DebtsView
                        onBack={() => setTela('lista')}
                        canLogInMonth={Boolean(current && debtType)}
                        onLogInMonth={(name, value) => {
                            const expenseId = newId()
                            addExpense(current.id, debtType.id, { id: expenseId, description: `Dívida: ${name}`, value, date: todayISO(), status: 'pago' })
                            return { budgetId: current.id, categoryId: debtType.id, expenseId }
                        }}
                    />
                )
            })()}

            {base === 'lista' && importMessage && (
                <ImportMessage message={importMessage} onClose={() => setImportMessage(null)} />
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
                    onGoals={() => setTela('metas')}
                    onDebts={() => setTela('dividas')}
                    onExportJSON={() => exportJSON(budgets, 'orcamentos.json')}
                    onExportCSV={() => exportCSVBudgets(budgets, 'orcamentos.csv')}
                    onImportJSON={async (file) => {
                        try {
                            const result = mergeImported(budgets, await importJSON(file), 'budgets')
                            result.toAdd.forEach(addBudget)
                            result.toUpdate.forEach(({ id, item }) => updateBudget(id, item))
                            setImportMessage(null)
                            toast.success(importSummary(result, 'mês', 'meses'))
                        } catch (e) {
                            setImportMessage({ ok: false, text: e.message })
                        }
                    }}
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

            {tela === 'formulario' && (
                <ScreenDialog open title={budgetToEdit ? 'Editar mês' : 'Novo mês'} onClose={cancelBudgetForm} wide>
                <BudgetForm
                    availableCategories={categories}
                    budgetToEdit={budgetToEdit}
                    onCancel={cancelBudgetForm}
                    onSave={(newBudget) => {
                        if (budgetToEdit) {
                            updateBudget(editBudgetId, newBudget)
                            if (selectedBudgetId === editBudgetId) {
                                setSelectedBudget(newBudget)
                            }
                            setTela('lista')
                        } else {
                            addBudget(newBudget)
                            openBudget(newBudget)
                        }
                        setBudgetToEdit(null)
                        setEditBudgetId(null)
                    }}
                />
                </ScreenDialog>
            )}

            {tela === 'importarExtrato' && selectedBudget && (
                <ScreenDialog open title="Trazer o extrato ou uma planilha" onClose={() => setTela('despesas')} wide>
                <StatementImport
                    budget={budgets.find((budget) => budget.id === selectedBudgetId) || selectedBudget}
                    onCancel={() => setTela('despesas')}
                    onImport={(categoryId, expenses) => {
                        addExpenses(selectedBudgetId, categoryId, expenses)
                        setTela('despesas')
                    }}
                />
                </ScreenDialog>
            )}

            {base === 'despesas' && selectedBudget && (
                <BudgetDetailView
                    budget={budgets.find((budget) => budget.id === selectedBudgetId) || selectedBudget}
                    onImportStatement={() => setTela('importarExtrato')}
                    onChangeSplit={(split) => patchBudget(selectedBudgetId, { split })}
                    onChangeIncome={(patch) => patchBudget(selectedBudgetId, patch)}
                    onAddLent={(categoryId, expense) => addExpense(selectedBudgetId, categoryId, expense)}
                    onUpdateAnyExpense={(budgetId, categoryId, expenseId, patch) => updateExpense(budgetId, categoryId, expenseId, patch)}
                    onChangePaidBy={(categoryId, expenseId, paidBy) => updateExpense(selectedBudgetId, categoryId, expenseId, { paidBy })}
                    budgets={budgets}
                    onQuickAdd={(categoryId, { description, value, installment, date }) => {
                        addExpenses(selectedBudgetId, categoryId, [{ description, value, installment, date: date || todayISO(), status: 'pago' }])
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
                <ScreenDialog open title={expenseToEdit ? 'Editar gasto' : 'Adicionar gasto'} onClose={cancelExpenseForm}>
                <ExpenseForm
                    expenseToEdit={expenseToEdit}
                    budget={selectedBudget}
                    onCancel={cancelExpenseForm}
                    shareWith={home ? { spaceId: home.id, names: home.others || 'quem mora com você' } : null}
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
                </ScreenDialog>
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

            {tela === 'formularioCategoria' && (
                <ScreenDialog open title={categoryToEdit ? 'Editar tipo de gasto' : 'Novo tipo de gasto'} onClose={cancelCategoryForm} wide>
                <CategoryForm
                    categoryToEdit={categoryToEdit}
                    onCancel={cancelCategoryForm}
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
                </ScreenDialog>
            )}

            {budgetToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Apagar mês"
                    confirmLabel="Apagar"
                    description={`Apagar "${budgetToRemove.name}" e todos os gastos dele? Isso não pode ser desfeito.`}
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
                    title="Apagar gasto"
                    confirmLabel="Apagar"
                    description={`Apagar "${expenseToRemove.description || 'este gasto'}"?`}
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
                    title="Apagar tipo de gasto"
                    confirmLabel="Apagar"
                    description={`Apagar o tipo de gasto "${categoryToRemove.name}"?`}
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
                    title={hasRecurringExpenses(copyTarget) ? 'Criar o mês seguinte' : 'Copiar mês'}
                    description={hasRecurringExpenses(copyTarget)
                        ? 'As contas fixas vêm junto, como Pendente e com a data no mês seguinte. Gastos avulsos ficam de fora.'
                        : 'Escreva o nome da cópia. Dica: marque os gastos como "Conta fixa" para que só eles sejam levados ao mês seguinte.'}
                    initialName={budgetMonth(copyTarget) ? monthLabel(addMonthsKey(budgetMonth(copyTarget), 1)) : `${copyTarget.name} (cópia)`}
                    initialValue={copyTarget.value ?? ''}
                    showValueField={true}
                    valueLabel="Quanto entra no mês"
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