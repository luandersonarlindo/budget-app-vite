import { installmentLabel, remainingAfter } from '../utils/installments'
import { normalizeSplit } from '../utils/split'
import { Progress } from "@/components/ui/progress"
import { FolderInput, Pencil, Trash2 } from 'lucide-react'
import {
    Select, SelectContent,
    SelectItem, SelectTrigger, SelectValue
} from '../components/ui/select'
import { formatCurrency } from '../utils/formatters'
import { formatDate } from '../utils/dates'
import { Badge } from './ui/badge'
import { getProgressColor } from '../utils/progressColor'
import { calculateTotalSpent } from '../utils/expenseCalculations'
import RowActions from './patterns/RowActions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'

function ExpenseList({ budget, onDeleteExpense, onEditExpense, onMoveExpense, onUpdateStatus, onChangePaidBy }) {
    const split = normalizeSplit(budget?.split)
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
                                <ul className="divide-y" aria-label={`Gastos de ${category.name}`}>
                                    {category.expenses.map((expense) => (
                                        <li key={expense.id} className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                                            <div className="min-w-0">
                                                <p className="flex flex-wrap items-center gap-2 font-medium">
                                                    {expense.description}
                                                    {expense.recurring && <Badge variant="secondary">Fixa</Badge>}
                                                    {expense.shared && <Badge variant="outline">Dividido</Badge>}
                                                    {installmentLabel(expense) && <Badge variant="secondary">Parcela {installmentLabel(expense)}</Badge>}
                                                </p>
                                                <p className="text-sm text-muted-foreground tabular-nums">
                                                    {formatCurrency(expense.value)}
                                                    {expense.date && ` · ${formatDate(expense.date)}`}
                                                    {remainingAfter(expense) > 0 && ` · faltam ${formatCurrency(remainingAfter(expense))}`}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                                                <Select
                                                    value={expense.status || 'pendente'}
                                                    onValueChange={(value) => onUpdateStatus(category.id, expense.id, value)}
                                                >
                                                    <SelectTrigger className={`w-36 ${getStatusColor(expense.status || 'pendente')}`}>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="pendente">Pendente</SelectItem>
                                                        <SelectItem value="pago">Pago</SelectItem>
                                                        <SelectItem value="nao_pago">Cancelado</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                {split && (
                                                    <Select
                                                        value={String(expense.paidBy === 1 ? 1 : 0)}
                                                        onValueChange={(value) => onChangePaidBy?.(category.id, expense.id, Number(value))}
                                                    >
                                                        <SelectTrigger className="w-40" aria-label="Quem pagou">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="0">Pagou: {split.people[0]}</SelectItem>
                                                            <SelectItem value="1">Pagou: {split.people[1]}</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                )}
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
                                                        }
                                                    ]}
                                                    destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onDeleteExpense(category.id, expense.id, expense.description) }}
                                                />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </CardContent>
                    </Card>
                )
            })}
            {/* Tipos sem gasto e sem limite: uma linha só, para a tela não ficar comprida (RF-58). */}
            {empty.length > 0 && (
                <p className="mb-6 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    Sem gastos ainda: {empty.map((category) => category.name).join(', ')}.
                </p>
            )}
        </div>
    )
}

function getStatusColor(status) {
    if (status === 'pago') return 'border-success/40 text-success bg-success/10'
    if (status === 'nao_pago') return 'text-muted-foreground bg-muted'
    return 'border-warning/40 text-warning bg-warning/10'
}

export default ExpenseList