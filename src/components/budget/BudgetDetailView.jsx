import { useState } from 'react'
import { ArrowLeft, Pencil, ChevronDown } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { calculateTotalSpent, getBillsSummary } from '../../utils/expenseCalculations'
import BarList from '../patterns/BarList'
import Nota from '../patterns/Nota'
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
import HomeShared from '../sharing/HomeShared'
import { IncomeDialog } from './HouseholdDialogs'
import { dailyAllowance, isCurrentMonth } from '../../utils/household'
import { homeSpace, useSpaces } from '../../utils/spaces'
import { installmentLabel } from '../../utils/installments'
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
    onChangeIncome,
    budgets = []
}) {
    const [tab, setTab] = useState('gastos')
    const hasInstallments = (budget.categories || []).some((category) => (category.expenses || []).some((expense) => installmentLabel(expense)))
    const [, setSkipped] = useState(0)
    const [dialog, setDialog] = useState(null)
    const today = todayISO()
    const gap = gapToFill(budget, budgets, today)
    const portrait = monthPortrait(budgets.some((item) => item.id === budget.id) ? budgets : [...budgets, budget], budgetMonth(budget))
    const bills = getBillsSummary(budget, todayISO())
    const expenses = (budget.categories || []).flatMap((category) => category.expenses || [])
    const paid = expenses.filter((expense) => expense.status === 'pago').reduce((acc, expense) => acc + (Number(expense.value) || 0), 0)
    // RF-16: o que sobra depois de pagar o que falta, por dia, até o dinheiro entrar de novo.
    const daily = isCurrentMonth(budget, today) && (Number(budget.value) || 0) > 0
        ? dailyAllowance({ available: bills.sobra, todayISO: today, payDay: budget.payDay })
        : null
    // Para onde foi: um tipo por linha, do maior para o menor; depois do 5º, o resto vira "Outros".
    const byType = (budget.categories || [])
        .map((category) => ({ key: category.id, label: category.name, value: calculateTotalSpent(category.expenses) }))
        .filter((row) => row.value > 0)
        .sort((a, b) => b.value - a.value)
    const whereRows = byType.length > 6
        ? [...byType.slice(0, 5), { key: 'outros', label: `Outros ${byType.length - 5}`, value: byType.slice(5).reduce((sum, row) => sum + row.value, 0) }]
        : byType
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
                <DropdownMenuItem onClick={onImportStatement}>Trazer o extrato ou uma planilha</DropdownMenuItem>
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
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 min-h-11 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os meses
                    </Button>
                )}
            />

            {/* Um número só, o que responde "quanto sobra": já desconta as contas que ainda vão sair. */}
            <Nota
                label={bills.sobra < 0 ? 'Passou do que entrou' : 'Sobra depois de pagar tudo'}
                value={bills.sobra}
                tone={bills.sobra < 0 ? 'falta' : undefined}
                cash
            >
                {daily && (
                    <p>
                        {daily.over
                            ? 'O que falta pagar já passa do que entrou.'
                            : `Dá ${formatCurrency(daily.perDay)} por dia ${untilLabel}.`}
                    </p>
                )}
            </Nota>

            {/* Filete único: três colunas que quebram com a letra grande; o flex-grow fecha a linha, sem buraco. */}
            <dl className="faixa-tres mt-3 mb-5 flex flex-wrap gap-px overflow-hidden rounded-lg border bg-border tabular-nums [&>div]:min-w-0 [&>div]:flex-1 [&>div]:basis-[6.5rem]">
                <div className="bg-card px-3 py-2.5">
                    {/* Seis especialistas leram o sublinhado como "link que não leva a nada": o lápis no rótulo diz que dá para mudar. */}
                    <dt className="flex items-center gap-1 text-sm text-muted-foreground">Entrou<Pencil className="h-3 w-3" aria-hidden /></dt>
                    <dd>
                        <Button variant="link" className="h-auto min-h-11 justify-start px-0 text-lg font-bold text-foreground no-underline hover:no-underline" onClick={() => setDialog('entrou')}>
                            {formatCurrency(Number(budget.value) || 0)}
                            <span className="sr-only"> (mudar)</span>
                        </Button>
                    </dd>
                </div>
                <div className="bg-card px-3 py-2.5">
                    <dt className="text-sm text-muted-foreground">Já paguei</dt>
                    <dd className="flex min-h-11 items-center text-lg font-bold">{formatCurrency(paid)}</dd>
                </div>
                {bills.quantidadeAPagar > 0 && (
                    <div className="bg-card px-3 py-2.5">
                        <dt className="text-sm text-muted-foreground">Falta pagar<span className="sr-only"> ({bills.quantidadeAPagar} conta{bills.quantidadeAPagar !== 1 ? 's' : ''})</span></dt>
                        {/* Vermelho só quando alguma conta venceu (DESIGN.md); sem vencida, é o amarelo de "Falta pagar". */}
                        <dd className={`flex min-h-11 items-center text-lg font-bold ${bills.vencidas.length > 0 ? 'text-destructive' : 'text-warning'}`}>{formatCurrency(bills.aPagar)}</dd>
                    </div>
                )}
            </dl>

            {/* O que falta pagar vem logo abaixo da faixa, antes do anotar, do gráfico e da lista por tipo: é o gesto do dia (crítica de 2026-12-05). */}
            <BillsPanel budget={budget} onPay={(expense) => onUpdateStatus(expense.categoryId, expense.id, 'pago')} onUnpay={(expense) => onUpdateStatus(expense.categoryId, expense.id, 'pendente')} />

            <QuickAdd
                options={(budget.categories || []).map((category) => ({ value: category.id, label: category.name }))}
                parse={parseBudgetEntry}
                guess={({ description }) => guessCategory(description, budget.categories)}
                describe={({ installment }) => (installment ? `parcela ${installment.number} de ${installment.total}` : '')}
                onAdd={({ description, value, option, installment }) => onQuickAdd(option, { description, value, installment })}
            />

            <div className="mb-2 flex flex-wrap gap-2">
                <Button variant="outline" onClick={onAddExpense}>Adicionar gasto com detalhes</Button>
                {more}
            </div>

            {/* Rodada 1 de UX/UI: o lembrete dos dias sem anotar vem depois do anotar rápido, e não antes. */}
            {gap && (
                <GapPrompt
                    key={gap.end}
                    gap={gap}
                    categories={budget.categories || []}
                    onFill={(categoryId, expense) => onQuickAdd(categoryId, expense)}
                    onSkip={() => { skipGap(gap); setSkipped((n) => n + 1) }}
                />
            )}

            {whereRows.length > 1 && (
                <BarList className="mt-6 border-t pt-5" title="Para onde foi o dinheiro" rows={whereRows} tone="serie" />
            )}

            <Tabs value={tab} onValueChange={setTab} className="mt-6">
                <TabsList aria-label="Partes do mês" className="flex-wrap">
                    <TabsTrigger value="gastos">Gastos</TabsTrigger>
                    {hasInstallments && <TabsTrigger value="contas">Parcelas</TabsTrigger>}
                    {home && <TabsTrigger value="casa">Dividido na casa</TabsTrigger>}
                </TabsList>
                <TabsContent value="gastos">
                    <ExpenseList
                        budget={budget}
                        onDeleteExpense={onDeleteExpense}
                        onEditExpense={onEditExpense}
                        onMoveExpense={onMoveExpense}
                        onUpdateStatus={onUpdateStatus}
                        onAddNew={onAddExpense}
                    />
                </TabsContent>
                {hasInstallments && (
                    <TabsContent value="contas">
                        <InstallmentsPanel budget={budget} />
                    </TabsContent>
                )}
                {home && (
                    <TabsContent value="casa">
                        <HomeShared entries={shared.home} month={budgetMonth(budget)} userId={dataOwner()} others={home.others} />
                    </TabsContent>
                )}
            </Tabs>
            <IncomeDialog
                open={dialog === 'entrou'}
                budget={budget}
                onClose={() => setDialog(null)}
                onSave={(patch) => { onChangeIncome?.(patch); setDialog(null) }}
            />
        </div>
    )
}

export default BudgetDetailView
