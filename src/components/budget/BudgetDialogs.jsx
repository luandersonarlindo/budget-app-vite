import ScreenDialog from '../patterns/ScreenDialog'
import BudgetForm from '../BudgetForm'
import ExpenseForm from '../ExpenseForm'
import CategoryForm from '../CategoryForm'
import { toast } from 'sonner'
import ConfirmDialog from '../ui/confirm-dialog'
import CopyDialog from '../ui/copy-dialog'
import StatementImport from './StatementImport'
import { hasRecurringExpenses } from '../../hooks/useBudgets'
import { addMonthsKey, budgetMonth, monthLabel } from '../../utils/months'

// Os formulários e as confirmações do Dinheiro de casa. Quem decide qual abre é o BudgetModule (estado `tela` e os "a editar/remover").
function BudgetDialogs({
    tela,
    setTela,
    budgets,
    categories,
    home,
    openBudget,
    selectedBudget,
    setSelectedBudget,
    selectedBudgetId,
    setSelectedBudgetId,
    budgetToEdit,
    setBudgetToEdit,
    editBudgetId,
    setEditBudgetId,
    expenseToEdit,
    setExpenseToEdit,
    editCategoryId,
    setEditCategoryId,
    editExpenseId,
    setEditExpenseId,
    categoryToEdit,
    setCategoryToEdit,
    categoryEditId,
    setCategoryEditId,
    budgetToRemove,
    setBudgetToRemove,
    expenseToRemove,
    setExpenseToRemove,
    categoryToRemove,
    setCategoryToRemove,
    copyTarget,
    setCopyTarget,
    actions
}) {
    const {
        addBudget,
        updateBudget,
        removeBudget,
        copyBudget,
        addExpense,
        addExpenses,
        updateExpense,
        removeExpense,
        moveAndUpdateExpense,
        addCategory,
        updateCategory,
        removeCategory
    } = actions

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
        <>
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

            {tela === 'formularioDespesa' && (
                <ScreenDialog open title={expenseToEdit ? 'Editar gasto' : 'Anotar gasto'} onClose={cancelExpenseForm}>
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
                        // Crítica de 2026-12-18: depois da confirmação, ainda dá para voltar atrás por alguns segundos.
                        const removed = (selectedBudget?.categories || [])
                            .find((category) => category.id === expenseToRemove.categoryId)
                            ?.expenses?.find((item) => item.id === expenseToRemove.expenseId)
                        const updatedBudget = removeExpense(
                            selectedBudgetId,
                            expenseToRemove.categoryId,
                            expenseToRemove.expenseId
                        )
                        if (updatedBudget) setSelectedBudget(updatedBudget)
                        if (removed) {
                            const { categoryId } = expenseToRemove
                            toast.success(`Apagado: ${removed.description || 'o gasto'}.`, {
                                duration: 10000,
                                action: {
                                    label: 'Desfazer',
                                    onClick: () => {
                                        const restored = addExpense(selectedBudgetId, categoryId, removed)
                                        if (restored) setSelectedBudget(restored)
                                    }
                                }
                            })
                        }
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
                        ? 'As contas fixas vêm junto, como "Falta pagar" e com a data no mês seguinte. Gastos avulsos ficam de fora.'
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
        </>
    )
}

export default BudgetDialogs
