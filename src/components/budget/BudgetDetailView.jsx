import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { getBillsSummary } from '../../utils/expenseCalculations'
import { todayISO } from '../../utils/dates'
import { Button } from '../ui/button'
import PageHeader from '../patterns/PageHeader'
import ErrorAlert from '../ui/error-alert'
import ExpenseList from '../ExpenseList'
import BillsPanel from './BillsPanel'
import QuickAdd from '../QuickAdd'
import { parseQuickEntry } from '../../utils/quickEntry'
import { extractInstallment } from '../../utils/installments'
import InstallmentsPanel from './InstallmentsPanel'
import SplitPanel from './SplitPanel'
import ReminderActions from './ReminderActions'

/**
 * BudgetDetailView - Tela de despesas de um orçamento
 * 
 * Props:
 * - budget: object
 *     The selected budget object containing categories and expenses
 *     
 * - expenseError: string | null
 *     Error message to display (null if no error)
 *     
 * - onBack: function
 *     Callback to navigate back to budget list (tela = 'lista')
 *     
 * - onAddExpense: function
 *     Callback to navigate to expense form for creation (tela = 'formularioDespesa')
 *     
 * - onEditExpense: function(categoryId, expenseId, expense)
 *     Callback when user clicks edit on an expense
 *     Must navigate to expense form (tela = 'formularioDespesa')
 *     
 * - onDeleteExpense: function(categoryId, expenseId, description)
 *     Callback when user clicks delete on an expense
 *     Expected to set up confirmation dialog state
 *     
 * - onMoveExpense: function(fromCategoryId, expenseId, toCategoryId)
 *     Callback when user moves expense between categories
 *     Expected to call moveExpense hook function and update selectedBudget
 *     
 * - onUpdateStatus: function(categoryId, expenseId, status)
 *     Callback when user toggles expense status (completed/pending)
 *     Expected to call updateExpenseStatus hook function and update selectedBudget
 *     
 * - onClearError: function
 *     Callback to clear the expense error message
 */

// "geladeira 3 de 12 250": parcela 3 de 12, valor 250 (RF-15).
function parseBudgetEntry(text) {
    const { text: rest, installment } = extractInstallment(text)
    return { ...parseQuickEntry(rest), installment }
}

function BudgetDetailView({
    budget,
    expenseError,
    onBack,
    onAddExpense,
    onEditExpense,
    onDeleteExpense,
    onMoveExpense,
    onUpdateStatus,
    onClearError,
    onImportStatement,
    onQuickAdd,
    onChangeSplit,
    onChangePaidBy
}) {
    const [tab, setTab] = useState('gastos')
    const bills = getBillsSummary(budget, todayISO())

    return (
        <div>
            <ErrorAlert message={expenseError} onClose={onClearError} />

            <PageHeader
                title={budget.name}
                description="Gastos do mês"
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os meses
                    </Button>
                )}
                action={<Button onClick={onAddExpense}>Adicionar gasto</Button>}
            >
                <Button variant="outline" onClick={onImportStatement}>
                    Importar extrato (CSV)
                </Button>
            </PageHeader>

            <QuickAdd
                options={(budget.categories || []).map((category) => ({ value: category.id, label: category.name }))}
                parse={parseBudgetEntry}
                describe={({ installment }) => (installment ? `parcela ${installment.number} de ${installment.total}` : '')}
                onAdd={({ description, value, option, installment }) => onQuickAdd(option, { description, value, installment })}
            />

            <Tabs value={tab} onValueChange={setTab} className="mt-6">
                <TabsList aria-label="Partes do mês">
                    <TabsTrigger value="gastos">Gastos</TabsTrigger>
                    <TabsTrigger value="contas">
                        Contas e parcelas
                        {bills.vencidas.length > 0 ? <span className="text-destructive">({bills.vencidas.length} vencida{bills.vencidas.length !== 1 ? 's' : ''})</span>
                            : bills.proximas.length > 0 ? <span className="text-warning">({bills.proximas.length})</span> : null}
                    </TabsTrigger>
                    <TabsTrigger value="dividir">Dividir e lembrar</TabsTrigger>
                </TabsList>
                <TabsContent value="gastos">
                    <ExpenseList
                        budget={budget}
                        onDeleteExpense={onDeleteExpense}
                        onEditExpense={onEditExpense}
                        onMoveExpense={onMoveExpense}
                        onUpdateStatus={onUpdateStatus}
                        onAddNew={onAddExpense}
                        onChangePaidBy={onChangePaidBy}
                    />
                </TabsContent>
                <TabsContent value="contas">
                    <BillsPanel budget={budget} />
                    <InstallmentsPanel budget={budget} />
                </TabsContent>
                <TabsContent value="dividir">
                    <SplitPanel budget={budget} onChange={onChangeSplit} />
                    <ReminderActions budget={budget} />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default BudgetDetailView
