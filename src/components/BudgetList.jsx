import { useState } from 'react'
import RowActions from './patterns/RowActions'
import { Copy, Pencil, PiggyBank, Trash2 } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'
import { getProgressColor } from '../utils/progressColor'
import { paginateLIFO } from '../utils/pagination'
import { calculateTotalSpent, getBillsSummary } from '../utils/expenseCalculations'
import { todayISO } from '../utils/dates'
import EmptyState from './EmptyState'
import PaginationControls from './PaginationControls'
import { Button } from './ui/button'
import { Card, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Progress } from './ui/progress'

function BudgetList({ budgets, onSelect, onDelete, onEdit, onCopy, onAddNew }) {
    const [currentPage, setCurrentPage] = useState(1)

    if (budgets.length === 0) {
        return (
            <EmptyState
                icon={PiggyBank}
                title="Nenhum mês ainda"
                description="Crie o primeiro mês para começar a anotar seus gastos."
                actionLabel="Novo mês"
                onAction={onAddNew}
            />
        )
    }

    const { pageItems, totalPages, safePage } = paginateLIFO(budgets, currentPage, 6)
    const today = todayISO()

    return (
        <div>
            <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pageItems.map((budget) => {
                    const allExpenses = budget.categories?.flatMap(c => c.expenses || []) ?? []
                    const totalSpent = calculateTotalSpent(allExpenses)
                    const percentSpent = budget.value > 0 ? (totalSpent / budget.value) * 100 : 0
                    const { vencidas, proximas } = getBillsSummary(budget, today)
                    const left = (Number(budget.value) || 0) - totalSpent

                    return (
                        <Card key={budget.id} className="flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
                            <CardHeader className="grid-cols-[minmax(0,1fr)] pb-2">
                                <CardTitle className="text-lg [overflow-wrap:anywhere]">{budget.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{left >= 0 ? 'Sobra depois de pagar tudo' : 'Passou do que entrou'}</p>
                                <p className={`numeral mt-1 ${formatCurrency(Math.abs(left)).length > 12 ? 'text-[min(1.75rem,7vw)]' : 'text-[min(2.25rem,10vw)]'} ${left >= 0 ? 'text-foreground' : 'text-destructive'}`}>
                                    {formatCurrency(Math.abs(left))}
                                </p>
                                <div className="space-y-1 mt-1">
                                    <div className="flex flex-wrap justify-between gap-x-3 text-xs text-muted-foreground">
                                        <span>Entrou {formatCurrency(budget.value)}</span>
                                        <span className={percentSpent > 100 ? 'text-destructive font-medium' : ''}>
                                            {Math.round(percentSpent)}% gasto
                                        </span>
                                    </div>
                                    <Progress
                                        value={Math.min(percentSpent, 100)}
                                        className={`mt-1 ${getProgressColor(percentSpent)}`}
                                    />
                                </div>
                                {vencidas.length > 0 && (
                                    <p className="mt-2 text-xs font-medium text-destructive">
                                        {vencidas.length} conta{vencidas.length !== 1 ? 's' : ''} vencida{vencidas.length !== 1 ? 's' : ''}
                                    </p>
                                )}
                                {proximas.length > 0 && (
                                    <p className="mt-1 text-xs font-medium text-warning">
                                        {proximas.length} conta{proximas.length !== 1 ? 's' : ''} vence{proximas.length !== 1 ? 'm' : ''} em até 7 dias
                                    </p>
                                )}
                            </CardHeader>
                            <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                                <div className="flex w-full flex-wrap items-center gap-2">

                                    <Button variant="secondary" className="flex-1 basis-40" onClick={() => onSelect(budget)}>

                                        Abrir o mês

                                    </Button>

                                    <RowActions

                                        name={budget.name}

                                        items={[

                                            { label: 'Editar', icon: Pencil, onSelect: () => onEdit(budget.id) },

                                            { label: 'Copiar para o próximo mês', icon: Copy, onSelect: () => onCopy(budget.id) }

                                        ]}

                                        destructive={{ label: 'Apagar o mês', icon: Trash2, onSelect: () => onDelete(budget.id) }}

                                    />

                                </div>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>

            <PaginationControls
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    )
}

export default BudgetList