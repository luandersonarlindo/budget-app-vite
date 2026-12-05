import { useState } from 'react'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { getBillsSummary } from '../../utils/expenseCalculations'
import { formatCurrency } from '../../utils/formatters'
import { guessCategory } from '../../utils/defaultCategories'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { todayISO } from '../../utils/dates'
import { Button } from '../ui/button'
import PageHeader from '../patterns/PageHeader'
import ErrorAlert from '../ui/error-alert'
import ExpenseList from '../ExpenseList'
import BillsPanel from './BillsPanel'
import QuickAdd from '../QuickAdd'
import GapPrompt from './GapPrompt'
import { gapToFill, monthPortrait, portraitText, skipGap } from '../../utils/habit'
import { whatsappShareLink } from '../../utils/weekSummary'
import { budgetMonth } from '../../utils/months'
import { parseQuickEntry } from '../../utils/quickEntry'
import { extractInstallment } from '../../utils/installments'
import InstallmentsPanel from './InstallmentsPanel'
import SplitPanel from './SplitPanel'
import ReminderActions from './ReminderActions'
import HomeShared from '../sharing/HomeShared'
import { IncomeDialog, LentDialog } from './HouseholdDialogs'
import { dailyAllowance, isCurrentMonth } from '../../utils/household'
import { homeSpace, useSpaces } from '../../utils/spaces'
import { dataOwner } from '../../utils/sync'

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
    onChangePaidBy,
    onChangeIncome,
    onAddLent,
    onUpdateAnyExpense,
    budgets = []
}) {
    const [tab, setTab] = useState('gastos')
    const [, setSkipped] = useState(0)
    const [dialog, setDialog] = useState(null)
    const today = todayISO()
    const gap = gapToFill(budget, budgets, today)
    const portrait = monthPortrait(budgets.some((item) => item.id === budget.id) ? budgets : [...budgets, budget], budgetMonth(budget))
    const bills = getBillsSummary(budget, todayISO())
    const expenses = (budget.categories || []).flatMap((category) => category.expenses || [])
    const paid = expenses.filter((expense) => expense.status === 'pago').reduce((acc, expense) => acc + (Number(expense.value) || 0), 0)
    const left = (Number(budget.value) || 0) - paid
    // RF-16: o que sobra depois de pagar o que falta, por dia, até o dinheiro entrar de novo.
    const daily = isCurrentMonth(budget, today) && (Number(budget.value) || 0) > 0
        ? dailyAllowance({ available: bills.sobra, todayISO: today, payDay: budget.payDay })
        : null
    const untilLabel = daily && (budget.payDay ? `até o dia ${Number(daily.until.slice(8, 10))}` : 'até o fim do mês')

    // RF-58 (simulação 3 da série 2): em cima, anotar e quanto sobra; o resto num "Mais", sempre no mesmo lugar.
    const more = (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    Mais
                    <ChevronDown className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDialog('entrou')}>O que entrou no mês</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDialog('ajudei')}>Ajudei ou emprestei</DropdownMenuItem>
                <DropdownMenuItem onClick={onImportStatement}>Trazer o extrato ou uma planilha</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTab('dividir')}>Dividir as contas com alguém</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTab('dividir')}>Lembretes e avisos</DropdownMenuItem>
                {portrait && portrait.spent > 0 && (
                    <DropdownMenuItem onClick={() => window.open(whatsappShareLink(portraitText(portrait)), '_blank', 'noopener')}>
                        Mandar o retrato do mês no WhatsApp
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )

    // Casa dividida (passo 8): uma aba com os gastos que cada um marcou como "Dividido".
    const shared = useSpaces()
    const home = homeSpace(shared.list)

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
                {more}
            </PageHeader>

            {gap && (
                <GapPrompt
                    key={gap.end}
                    gap={gap}
                    categories={budget.categories || []}
                    onFill={(categoryId, expense) => onQuickAdd(categoryId, expense)}
                    onSkip={() => { skipGap(gap); setSkipped((n) => n + 1) }}
                />
            )}

            <QuickAdd
                options={(budget.categories || []).map((category) => ({ value: category.id, label: category.name }))}
                parse={parseBudgetEntry}
                guess={({ description }) => guessCategory(description, budget.categories)}
                describe={({ installment }) => (installment ? `parcela ${installment.number} de ${installment.total}` : '')}
                onAdd={({ description, value, option, installment }) => onQuickAdd(option, { description, value, installment })}
            />

            {/* Um cartão só quando não há nada pendente; com contas a pagar, mostra também o que sobra depois delas. */}
            <div className={`mb-2 grid gap-3 ${bills.quantidadeAPagar > 0 ? 'sm:grid-cols-2' : ''}`} aria-label="Resumo do mês">
                <div className="rounded-lg border bg-card p-4">
                    <p className="text-sm text-muted-foreground">Sobra no mês</p>
                    <p className={`text-2xl font-semibold tabular-nums ${left < 0 ? 'text-destructive' : ''}`}>{formatCurrency(left)}</p>
                    <p className="text-sm text-muted-foreground tabular-nums">
                        <button type="button" className="underline underline-offset-2" onClick={() => setDialog('entrou')}>Entrou {formatCurrency(Number(budget.value) || 0)}</button>
                        {' '}· já pagou {formatCurrency(paid)}
                    </p>
                    {daily && (
                        <p className={`mt-1 text-sm font-medium ${daily.over ? 'text-destructive' : ''}`}>
                            {daily.over
                                ? 'O que falta pagar já passa do que entrou.'
                                : `Dá para gastar ${formatCurrency(daily.perDay)} por dia ${untilLabel}.`}
                        </p>
                    )}
                </div>
                {bills.quantidadeAPagar > 0 && (
                    <div className="rounded-lg border bg-card p-4">
                        <p className="text-sm text-muted-foreground">Depois de pagar o que falta</p>
                        <p className={`text-2xl font-semibold tabular-nums ${bills.sobra < 0 ? 'text-destructive' : ''}`}>{formatCurrency(bills.sobra)}</p>
                        <p className="text-sm text-muted-foreground tabular-nums">
                            Falta pagar {formatCurrency(bills.aPagar)} ({bills.quantidadeAPagar} conta{bills.quantidadeAPagar !== 1 ? 's' : ''})
                        </p>
                    </div>
                )}
            </div>

            <Tabs value={tab} onValueChange={setTab} className="mt-4">
                <TabsList aria-label="Partes do mês" className="flex-wrap">
                    <TabsTrigger value="gastos">Gastos</TabsTrigger>
                    <TabsTrigger value="contas">
                        Contas e parcelas
                        {bills.vencidas.length > 0 ? <span className="text-destructive">({bills.vencidas.length} vencida{bills.vencidas.length !== 1 ? 's' : ''})</span>
                            : bills.proximas.length > 0 ? <span className="text-warning">({bills.proximas.length})</span> : null}
                    </TabsTrigger>
                    {home && <TabsTrigger value="casa">Dividido na casa</TabsTrigger>}
                    {tab === 'dividir' && <TabsTrigger value="dividir">Dividir e lembrar</TabsTrigger>}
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
                {home && (
                    <TabsContent value="casa">
                        <HomeShared entries={shared.home} month={budgetMonth(budget)} userId={dataOwner()} others={home.others} />
                    </TabsContent>
                )}
                <TabsContent value="dividir">
                    <SplitPanel budget={budget} onChange={onChangeSplit} />
                    <ReminderActions budget={budget} />
                </TabsContent>
            </Tabs>
            <IncomeDialog
                open={dialog === 'entrou'}
                budget={budget}
                onClose={() => setDialog(null)}
                onSave={(patch) => { onChangeIncome?.(patch); setDialog(null) }}
            />
            <LentDialog
                open={dialog === 'ajudei'}
                budget={budget}
                budgets={budgets}
                onClose={() => setDialog(null)}
                onAdd={(categoryId, expense) => onAddLent?.(categoryId, expense)}
                onUpdate={onUpdateAnyExpense}
            />
        </div>
    )
}

export default BudgetDetailView
