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
import { calculateTotalSpent, getBillsSummary } from '../utils/expenseCalculations'
import RowActions from './patterns/RowActions'

function ExpenseList({ budget, onDeleteExpense, onEditExpense, onMoveExpense, onUpdateStatus }) {
    const today = todayISO()
    const [justPaid, setJustPaid] = useJustPaid()
    const faltaPagar = getBillsSummary(budget, today).aPagar
    const empty = budget.categories.filter((category) => category.expenses.length === 0 && !(Number(category.percent) > 0))
    // Um quadro só, uma faixa por tipo. O total de cada tipo vem no cabeçalho, com a barra de quanto pesa no mês:
    // aqui fica o nome, o limite (quando há) e os gastos (crítica de 2026-12-05, P1).
    // Rodada 1 de UX/UI: o "Para onde foi o dinheiro" virou o cabeçalho de cada tipo (total e barra), do maior para o menor.
    const totalGeral = budget.categories.reduce((sum, category) => sum + calculateTotalSpent(category.expenses), 0)
    const shown = budget.categories
        .filter((category) => category.expenses.length > 0 || Number(category.percent) > 0)
        .sort((a, b) => calculateTotalSpent(b.expenses) - calculateTotalSpent(a.expenses))
    return (
        <div>
            {shown.length > 0 && <div className="mb-6 divide-y rounded-lg border bg-card">
            {shown.map((category) => {
                const limite = budget.value * (Number(category.percent) || 0) / 100
                const totalGasto = calculateTotalSpent(category.expenses)
                const percentualGasto = limite > 0 ? (totalGasto / limite) * 100 : 0
                const disponivel = limite - totalGasto

                // RF-58 (simulação 3 da série 2): uma linha por tipo, no lugar das três barrinhas.
                return (
                    <section key={category.id} aria-label={category.name} className="px-4 py-3 sm:px-5">
                        <div className="flex items-baseline justify-between gap-3">
                            <h2 className="min-w-0 font-semibold [overflow-wrap:anywhere]">{category.name}</h2>
                            {totalGasto > 0 && <p className="shrink-0 font-semibold tabular-nums">{formatCurrency(totalGasto)}</p>}
                        </div>
                        {totalGasto > 0 && totalGeral > totalGasto && (
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                                <div className="h-full rounded-full bg-primary/70" style={{ width: `${Math.max(2, Math.round((totalGasto / totalGeral) * 100))}%` }} />
                            </div>
                        )}
                        {limite > 0 && (
                            <div className="mt-1 space-y-2 text-sm text-muted-foreground">
                                <p className="tabular-nums">
                                    Limite {formatCurrency(limite)} ·{' '}
                                    {disponivel >= 0 ? `sobra ${formatCurrency(disponivel)}` : `passou ${formatCurrency(-disponivel)}`}
                                </p>
                                <Progress
                                    value={Math.min(percentualGasto, 100)}
                                    aria-label={`${category.name}: ${percentualGasto.toFixed(0)}% do limite`}
                                    className={getProgressColor(percentualGasto)}
                                />
                            </div>
                        )}
                        <div>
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
                                            : { label: 'Voltar para falta pagar', icon: Undo2, onSelect: () => onUpdateStatus(category.id, expense.id, 'pendente') }
                                        // Rodada 8: a conta a pagar tem um lugar só para o "Paguei" (o bloco "Falta pagar"); aqui ele fica dentro de "Opções".
                                        const payItem = { label: 'Paguei', icon: Check, onSelect: () => { onUpdateStatus(category.id, expense.id, 'pago'); setJustPaid(expense.id) } }
                                        const actions = (
                                            <RowActions
                                                name={expense.description}
                                                items={[
                                                    ...(unpaid ? [payItem] : []),
                                                    { label: 'Editar', icon: Pencil, onSelect: () => onEditExpense(category.id, expense.id, expense) },
                                                    {
                                                        label: 'Mover para outro tipo',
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
                                                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1">
                                                    <div className="contents">
                                                        <p className="col-start-1 row-start-1 flex flex-wrap items-center gap-2 font-medium [overflow-wrap:anywhere]">
                                                            {expense.description}
                                                            {expense.recurring && <Badge variant="secondary">Fixa</Badge>}
                                                            {expense.shared && <Badge variant="outline">Dividido</Badge>}
                                                            {installmentLabel(expense) && <Badge variant="secondary">Parcela {installmentLabel(expense)}</Badge>}
                                                        </p>
                                                        {!unpaid && justPaid === expense.id ? (
                                                            // A confirmação troca a linha da data, no mesmo lugar: a lista não pula (rodada 3).
                                                            <p role="status" className="col-start-1 row-start-2 mt-0.5 flex items-start gap-1.5 text-sm font-semibold text-success">
                                                                <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                                                                <span>Paga: {formatCurrency(expense.value)}. {faltaPagar > 0 ? `Falta pagar agora ${formatCurrency(faltaPagar)}.` : 'Nada mais a pagar.'}</span>
                                                            </p>
                                                        ) : (
                                                            <p className="col-start-1 row-start-2 mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground tabular-nums">
                                                                {expense.date && <span>{formatDate(expense.date)}</span>}
                                                                {remainingAfter(expense) > 0 && <span>faltam {formatCurrency(remainingAfter(expense))}</span>}
                                                                <StateWord state={state} />
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="contents">
                                                        <p className={`col-start-2 row-start-1 text-right font-semibold tabular-nums ${state === 'cancelada' ? 'text-muted-foreground line-through' : ''}`}>{formatCurrency(expense.value)}</p>
                                                        {!(justPaid === expense.id && !unpaid) && <div className="col-start-2 row-start-2 justify-self-end">{actions}</div>}
                                                        {!unpaid && justPaid === expense.id && (
                                                            <Button
                                                                variant="outline"
                                                                className="col-start-2 row-start-2 min-h-11 justify-self-end"
                                                                onClick={() => {
                                                                    onUpdateStatus(category.id, expense.id, 'pendente')
                                                                    setJustPaid(null)
                                                                }}
                                                                aria-label={`Desfazer: ${expense.description} volta a falta pagar`}
                                                            >
                                                                <Undo2 className="size-4" aria-hidden />
                                                                Desfazer
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                            </li>
                                        )
                                    })}
                                </ul>
                                </details>
                            )}
                        </div>
                    </section>
                )
            })}
            </div>}
            {/* Tipos sem gasto e sem limite: uma linha só, para a tela não ficar comprida (RF-58). */}
            {empty.length > 0 && (
                <p className="mb-6 px-1 text-sm text-muted-foreground">
                    Tipos sem gasto neste mês: {empty.map((category) => category.name).join(', ')}.
                </p>
            )}
        </div>
    )
}

// "Ver os 3 gastos (2 pagos, 1 falta pagar)"
function summaryLabel(expenses, today) {
    const count = { paga: 0, falta: 0, vencida: 0, cancelada: 0 }
    expenses.forEach((expense) => { count[expenseState(expense, today)] += 1 })
    // Só o que pede atenção vai no resumo: "3 vencidas" e "8 faltam pagar"; o resto está nas linhas (rodada 3).
    const parts = [
        count.vencida && `${count.vencida} vencida${count.vencida !== 1 ? 's' : ''}`,
        count.falta && `${count.falta} ${count.falta !== 1 ? 'faltam' : 'falta'} pagar`
    ].filter(Boolean)
    const total = expenses.length
    const base = total === 1 ? 'Ver o gasto' : `Ver os ${total} gastos`
    return parts.length ? `${base} · ${parts.join(' · ')}` : base
}

export default ExpenseList