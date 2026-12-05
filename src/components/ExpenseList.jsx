import { installmentLabel, remainingAfter } from '../utils/installments'
import { Progress } from "@/components/ui/progress"
import { Ban, Check, ChevronRight, FolderInput, Pencil, Trash2, Undo2 } from 'lucide-react'
import { Button } from './ui/button'
import useJustPaid from '../hooks/useJustPaid'
import { formatCurrency } from '../utils/formatters'
import { formatDate, todayISO } from '../utils/dates'
import { expenseState } from '../utils/expenseState'
import StateWord from './patterns/StateWord'
import { Badge } from './ui/badge'
import { getProgressColor } from '../utils/progressColor'
import { calculateTotalSpent } from '../utils/expenseCalculations'
import RowActions from './patterns/RowActions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'

function ExpenseList({ budget, onDeleteExpense, onEditExpense, onMoveExpense, onUpdateStatus }) {
    const today = todayISO()
    const [justPaid, setJustPaid] = useJustPaid()
    const empty = budget.categories.filter((category) => category.expenses.length === 0 && !(Number(category.percent) > 0))
    return (
        <div>
            {budget.categories.filter((category) => category.expenses.length > 0 || Number(category.percent) > 0).map((category) => {
                const limite = budget.value * (Number(category.percent) || 0) / 100
                const totalGasto = calculateTotalSpent(category.expenses)
                const percentualGasto = limite > 0 ? (totalGasto / limite) * 100 : 0
                const disponivel = limite - totalGasto

                // RF-58 (simulação 3 da série 2): uma linha por tipo, no lugar das três barrinhas.
                return (
                    <Card key={category.id} className="mb-6">
                        <CardHeader>
                            <CardTitle>{category.name}</CardTitle>
                            <CardDescription className="mt-2 space-y-2">
                                <p className="tabular-nums">
                                    Gastou <strong className="text-foreground">{formatCurrency(totalGasto)}</strong>
                                    {limite > 0 && (
                                        <>
                                            {' '}de {formatCurrency(limite)} ·{' '}
                                            {disponivel >= 0 ? `sobra ${formatCurrency(disponivel)}` : `passou ${formatCurrency(-disponivel)}`}
                                        </>
                                    )}
                                </p>
                                {limite > 0 && (
                                    <Progress
                                        value={Math.min(percentualGasto, 100)}
                                        aria-label={`${category.name}: ${percentualGasto.toFixed(0)}% do limite`}
                                        className={getProgressColor(percentualGasto)}
                                    />
                                )}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {category.expenses.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Nenhum gasto deste tipo ainda.</p>
                            ) : (
                                // A lista por tipo fica recolhida: o que falta pagar já aparece no bloco "Falta pagar" acima.
                                <details className="group">
                                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-destaque [&::-webkit-details-marker]:hidden">
                                    <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden />
                                    {summaryLabel(category.expenses, today)}
                                </summary>
                                <ul className="mt-2 divide-y" aria-label={`Gastos de ${category.name}`}>
                                    {category.expenses.map((expense) => {
                                        const state = expenseState(expense, today)
                                        const unpaid = state === 'falta' || state === 'vencida'
                                        const statusItem = unpaid
                                            ? { label: 'Não vou pagar (cancelar)', icon: Ban, onSelect: () => onUpdateStatus(category.id, expense.id, 'nao_pago') }
                                            : { label: 'Marcar como falta pagar', icon: Undo2, onSelect: () => onUpdateStatus(category.id, expense.id, 'pendente') }
                                        const actions = (
                                            <RowActions
                                                name={expense.description}
                                                items={[
                                                    { label: 'Editar', icon: Pencil, onSelect: () => onEditExpense(category.id, expense.id, expense) },
                                                    {
                                                        label: 'Mover para',
                                                        icon: FolderInput,
                                                        options: budget.categories
                                                            .filter((cat) => cat.id !== category.id)
                                                            .map((cat) => ({ label: cat.name, onSelect: () => onMoveExpense(category.id, expense.id, cat.id) }))
                                                    },
                                                    statusItem
                                                ]}
                                                destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onDeleteExpense(category.id, expense.id, expense.description) }}
                                            />
                                        )
                                        return (
                                            <li key={expense.id} className="py-3 first:pt-0 last:pb-0">
                                                {/* Com a letra grande, a coluna do valor desce para a linha de baixo em vez de cobrir a data. */}
                                                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                                                    <div className="min-w-[9rem] flex-1">
                                                        <p className="flex flex-wrap items-center gap-2 font-medium">
                                                            {expense.description}
                                                            {expense.recurring && <Badge variant="secondary">Fixa</Badge>}
                                                            {expense.shared && <Badge variant="outline">Dividido</Badge>}
                                                            {installmentLabel(expense) && <Badge variant="secondary">Parcela {installmentLabel(expense)}</Badge>}
                                                        </p>
                                                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground tabular-nums">
                                                            {expense.date && <span>{formatDate(expense.date)}</span>}
                                                            {remainingAfter(expense) > 0 && <span>faltam {formatCurrency(remainingAfter(expense))}</span>}
                                                            <StateWord state={state} />
                                                        </p>
                                                    </div>
                                                    <div className="ml-auto flex shrink-0 flex-col items-end gap-1">
                                                        <p className={`font-semibold tabular-nums ${state === 'cancelada' ? 'text-muted-foreground line-through' : ''}`}>{formatCurrency(expense.value)}</p>
                                                        {!unpaid && justPaid !== expense.id && actions}
                                                    </div>
                                                </div>
                                                {/* Uma conta só tem um gesto útil: "Paguei". O resto fica em Opções (crítica de 2026-12-05). */}
                                                {unpaid && (
                                                    <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                                                        <Button
                                                            variant="outline"
                                                            className="min-h-11 flex-[1_0_auto] whitespace-nowrap border-success/50 bg-success/10 text-success hover:bg-success/15 hover:text-success sm:flex-none"
                                                            onClick={() => {
                                                                onUpdateStatus(category.id, expense.id, 'pago')
                                                                setJustPaid(expense.id)
                                                            }}
                                                            aria-label={`Paguei: ${expense.description}`}
                                                        >
                                                            <Check className="size-4" aria-hidden />
                                                            Paguei
                                                        </Button>
                                                        {actions}
                                                    </div>
                                                )}
                                                {/* Logo depois do "Paguei": confirma no mesmo lugar, com Desfazer; o "Opções" fica onde estava. */}
                                                {!unpaid && justPaid === expense.id && (
                                                    <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                                                        <p role="status" aria-label={`${expense.description}: paga.`} className="flex min-h-11 flex-1 items-center gap-1.5 font-semibold text-success">
                                                            <Check className="size-4 shrink-0" aria-hidden />
                                                            Feito.
                                                        </p>
                                                        <Button
                                                            variant="outline"
                                                            className="min-h-11"
                                                            onClick={() => {
                                                                onUpdateStatus(category.id, expense.id, 'pendente')
                                                                setJustPaid(null)
                                                            }}
                                                            aria-label={`Desfazer: ${expense.description} volta a falta pagar`}
                                                        >
                                                            <Undo2 className="size-4" aria-hidden />
                                                            Desfazer
                                                        </Button>
                                                        {actions}
                                                    </div>
                                                )}
                                            </li>
                                        )
                                    })}
                                </ul>
                                </details>
                            )}
                        </CardContent>
                    </Card>
                )
            })}
            {/* Tipos sem gasto e sem limite: uma linha só, para a tela não ficar comprida (RF-58). */}
            {empty.length > 0 && (
                <p className="mb-6 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    Nenhum gasto ainda em: {empty.map((category) => category.name).join(', ')}.
                </p>
            )}
        </div>
    )
}

// "Ver os 3 gastos (2 pagos, 1 falta pagar)"
function summaryLabel(expenses, today) {
    const count = { paga: 0, falta: 0, vencida: 0, cancelada: 0 }
    expenses.forEach((expense) => { count[expenseState(expense, today)] += 1 })
    const parts = [
        count.paga && `${count.paga} paga${count.paga !== 1 ? 's' : ''}`,
        count.falta && `${count.falta} falta${count.falta !== 1 ? 'm' : ''} pagar`,
        count.vencida && `${count.vencida} vencida${count.vencida !== 1 ? 's' : ''}`,
        count.cancelada && `${count.cancelada} cancelada${count.cancelada !== 1 ? 's' : ''}`
    ].filter(Boolean)
    const total = expenses.length
    return `Ver ${total === 1 ? 'o gasto' : `os ${total} gastos`}${parts.length ? ` (${parts.join(', ')})` : ''}`
}

export default ExpenseList