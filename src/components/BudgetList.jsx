import { useState } from 'react'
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
                title="Nenhum orçamento cadastrado"
                description="Crie seu primeiro orçamento para começar a controlar suas finanças."
                actionLabel="Adicionar Orçamento"
                onAction={onAddNew}
            />
        )
    }

    const { pageItems, totalPages, safePage } = paginateLIFO(budgets, currentPage, 6)
    const today = todayISO()

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pageItems.map((budget) => {
                    const allExpenses = budget.categories?.flatMap(c => c.expenses || []) ?? []
                    const totalExpenses = allExpenses.length
                    const totalSpent = calculateTotalSpent(allExpenses)
                    const percentSpent = budget.value > 0 ? (totalSpent / budget.value) * 100 : 0
                    const { vencidas, proximas } = getBillsSummary(budget, today)

                    return (
                        <Card key={budget.id} className="flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
                            <CardHeader className="pb-2">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                    Orçamento
                                </p>
                                <CardTitle className="text-lg">{budget.name}</CardTitle>
                                <p className="text-3xl font-bold text-foreground">
                                    {formatCurrency(budget.value)}
                                </p>
                                <div className="space-y-1 mt-1">
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>{totalExpenses} despesa{totalExpenses !== 1 ? 's' : ''}</span>
                                        <span className={percentSpent > 100 ? 'text-red-500 font-medium' : ''}>
                                            {percentSpent.toFixed(1)}% gasto
                                        </span>
                                    </div>
                                    <Progress
                                        value={Math.min(percentSpent, 100)}
                                        className={`mt-1 ${getProgressColor(percentSpent)}`}
                                    />
                                </div>
                                {vencidas.length > 0 && (
                                    <p className="mt-2 text-xs font-medium text-red-600 dark:text-red-400">
                                        {vencidas.length} conta{vencidas.length !== 1 ? 's' : ''} vencida{vencidas.length !== 1 ? 's' : ''}
                                    </p>
                                )}
                                {proximas.length > 0 && (
                                    <p className="mt-1 text-xs font-medium text-yellow-600 dark:text-yellow-400">
                                        {proximas.length} conta{proximas.length !== 1 ? 's' : ''} vence{proximas.length !== 1 ? 'm' : ''} em até 7 dias
                                    </p>
                                )}
                            </CardHeader>
                            <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                                <Button className="w-full" onClick={() => onSelect(budget)}>
                                    Ver despesas
                                </Button>
                                <div className="flex flex-wrap gap-2 w-full justify-end">
                                    <Button variant="outline" size="sm" onClick={() => onEdit(budget.id)}>
                                        <Pencil className="h-4 w-4" />
                                        Editar
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => onCopy(budget.id)}>
                                        <Copy className="h-4 w-4" />
                                        Copiar
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onDelete(budget.id)}
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Apagar
                                    </Button>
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