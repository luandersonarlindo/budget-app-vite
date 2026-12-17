import ScreenDialog from '../patterns/ScreenDialog'
import ConfirmDialog from '../ui/confirm-dialog'
import CopyDialog from '../ui/copy-dialog'
import PeriodForm from '../forms/PeriodForm'
import IncomeForm from '../forms/IncomeForm'
import ExpenseFormBusiness from '../forms/ExpenseFormBusiness'
import { listTags } from '../../utils/products'
import { staffList } from '../../utils/businessExtras'

// Os formulários e as confirmações do Negócio. Quem decide qual abre é o BusinessModule (estado `tela` e os "a editar/remover").
function BusinessDialogs({
    tela,
    setTela,
    periods,
    selectedPeriod,
    selectedPeriodId,
    setSelectedPeriodId,
    settings,
    labs,
    periodToEdit,
    setPeriodToEdit,
    incomeToEdit,
    setIncomeToEdit,
    expenseToEdit,
    setExpenseToEdit,
    periodToRemove,
    setPeriodToRemove,
    incomeToRemove,
    setIncomeToRemove,
    expenseToRemove,
    setExpenseToRemove,
    copyTarget,
    setCopyTarget,
    actions
}) {
    const { addPeriod, copyPeriod, updatePeriod, removePeriod, addIncome, updateIncome, removeIncome, addExpense, updateExpense, removeExpense } = actions

    const cancelPeriodForm = () => {
        setPeriodToEdit(null)
        setTela('listaPeriodos')
    }
    const cancelIncomeForm = () => {
        setIncomeToEdit(null)
        setTela('detalhePeriodo')
    }
    const cancelExpenseForm = () => {
        setExpenseToEdit(null)
        setTela('detalhePeriodo')
    }

    return (
        <>
            {tela === 'formularioPeriodo' && (
                <ScreenDialog open title={periodToEdit ? 'Editar período' : 'Novo período'} onClose={cancelPeriodForm}>
                <PeriodForm
                    period={periodToEdit}
                    onSave={(name) => {
                        if (periodToEdit) updatePeriod(periodToEdit.id, { name })
                        else addPeriod(name)
                        setPeriodToEdit(null)
                        setTela('listaPeriodos')
                    }}
                    onCancel={cancelPeriodForm}
                />
                </ScreenDialog>
            )}

            {tela === 'formularioReceita' && selectedPeriod && (
                <ScreenDialog open title={incomeToEdit ? 'Editar venda' : 'Adicionar venda'} onClose={cancelIncomeForm}>
                <IncomeForm
                    income={incomeToEdit}
                    askKind={settings.activity === 'ambos'}
                    tags={listTags(periods)}
                    staffNames={staffList(periods)}
                    extras={labs}
                    onSave={(income) => {
                        if (incomeToEdit) updateIncome(selectedPeriod.id, incomeToEdit.id, income)
                        else addIncome(selectedPeriod.id, income)
                        setIncomeToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={cancelIncomeForm}
                />
                </ScreenDialog>
            )}

            {tela === 'formularioDespesa' && selectedPeriod && (
                <ScreenDialog open title={expenseToEdit ? 'Editar gasto' : 'Adicionar gasto'} onClose={cancelExpenseForm}>
                <ExpenseFormBusiness
                    expense={expenseToEdit}
                    tags={listTags(periods)}
                    onSave={(expense) => {
                        if (expenseToEdit) updateExpense(selectedPeriod.id, expenseToEdit.id, expense)
                        else addExpense(selectedPeriod.id, expense)
                        setExpenseToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={cancelExpenseForm}
                />
                </ScreenDialog>
            )}

            {periodToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover período"
                    description={`Tem certeza que deseja remover "${periodToRemove.name}"?`}
                    onCancel={() => setPeriodToRemove(null)}
                    onConfirm={() => {
                        removePeriod(periodToRemove.id)
                        if (selectedPeriodId === periodToRemove.id) {
                            setSelectedPeriodId(null)
                            setTela('listaPeriodos')
                        }
                        setPeriodToRemove(null)
                    }}
                />
            )}

            {copyTarget && (
                <CopyDialog
                    open={true}
                    initialName={`${copyTarget.name} (cópia)`}
                    onCancel={() => setCopyTarget(null)}
                    onConfirm={(name) => {
                        if (name && name.trim()) {
                            copyPeriod(copyTarget.id, name.trim())
                        } else {
                            copyPeriod(copyTarget.id)
                        }
                        setCopyTarget(null)
                    }}
                />
            )}

            {incomeToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover receita"
                    description={`Tem certeza que deseja remover "${incomeToRemove.income.description}"?`}
                    onCancel={() => setIncomeToRemove(null)}
                    onConfirm={() => {
                        removeIncome(incomeToRemove.periodId, incomeToRemove.income.id)
                        setIncomeToRemove(null)
                    }}
                />
            )}

            {expenseToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover despesa"
                    description={`Tem certeza que deseja remover "${expenseToRemove.expense.description}"?`}
                    onCancel={() => setExpenseToRemove(null)}
                    onConfirm={() => {
                        removeExpense(expenseToRemove.periodId, expenseToRemove.expense.id)
                        setExpenseToRemove(null)
                    }}
                />
            )}
        </>
    )
}

export default BusinessDialogs
