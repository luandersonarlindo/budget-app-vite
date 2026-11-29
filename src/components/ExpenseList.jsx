import { Field, FieldLabel } from "@/components/ui/field"
import { installmentLabel, remainingAfter } from '../utils/installments'
import { normalizeSplit } from '../utils/split'
import { Progress } from "@/components/ui/progress"
import { FolderInput, Pencil, Receipt, Trash2 } from 'lucide-react'
import {
    Select, SelectContent,
    SelectItem, SelectTrigger, SelectValue
} from '../components/ui/select'
import { formatCurrency } from '../utils/formatters'
import { formatDate } from '../utils/dates'
import { Badge } from './ui/badge'
import { getProgressColor } from '../utils/progressColor'
import { calculateTotalSpent } from '../utils/expenseCalculations'
import EmptyState from './EmptyState'
import RowActions from './patterns/RowActions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'

function ExpenseList({ budget, onDeleteExpense, onEditExpense, onMoveExpense, onUpdateStatus, onAddNew, onChangePaidBy }) {
    const split = normalizeSplit(budget?.split)
    return (
        <div>
            {budget.categories.map((category) => {
                const limite = budget.value * category.percent / 100
                const totalGasto = calculateTotalSpent(category.expenses)

                const percentualGasto = limite > 0 ? (totalGasto / limite) * 100 : 0
                const disponivel = limite - totalGasto

                return (
                    <Card key={category.id} className="mb-6">
                        <CardHeader>
                            <CardTitle>{category.name} — {category.percent}%</CardTitle>
                            <CardDescription className="flex flex-wrap md:flex-nowrap lg:flex-nowrap max-w-full gap-4 mt-4">
                                <Field>
                                    <FieldLabel>
                                        Limite: {formatCurrency(limite)}
                                    </FieldLabel>
                                    <Progress
                                        value={percentualGasto}
                                        className={`mt-2 ${getProgressColor(percentualGasto)}`}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel>
                                        Gasto: {formatCurrency(totalGasto)} ({percentualGasto.toFixed(1)}%)
                                    </FieldLabel>
                                    <Progress
                                        value={percentualGasto}
                                        className={`mt-2 ${getProgressColor(percentualGasto)}`}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel>
                                        Disponível: {formatCurrency(disponivel)} ({(100 - percentualGasto).toFixed(1)}%)
                                    </FieldLabel>
                                    <Progress
                                        value={percentualGasto}
                                        className={`mt-2 ${getProgressColor(percentualGasto)}`}
                                    />
                                </Field>
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {category.expenses.length === 0 ? (
                                <EmptyState
                                    icon={Receipt}
                                    title="Nenhum gasto"
                                    description="Anote o primeiro gasto deste tipo."
                                    actionLabel="Adicionar gasto"
                                    onAction={onAddNew}
                                />
                            ) : (
                                <ul className="divide-y" aria-label={`Gastos de ${category.name}`}>
                                    {category.expenses.map((expense) => (
                                        <li key={expense.id} className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                                            <div className="min-w-0">
                                                <p className="flex flex-wrap items-center gap-2 font-medium">
                                                    {expense.description}
                                                    {expense.recurring && <Badge variant="secondary">Fixa</Badge>}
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
        </div>
    )
}

function getStatusColor(status) {
    if (status === 'pago') return 'border-success/40 text-success bg-success/10'
    if (status === 'nao_pago') return 'text-muted-foreground bg-muted'
    return 'border-warning/40 text-warning bg-warning/10'
}

export default ExpenseList