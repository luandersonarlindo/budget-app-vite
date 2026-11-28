import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from './ui/card'
import { Button } from './ui/button'
import { formatCurrency } from '../utils/formatters'
import { paginateLIFO } from '../utils/pagination'
import PaginationControls from './PaginationControls'
import { Pencil, Copy, Trash2 } from 'lucide-react'

function PeriodList({ periods, onSelect, onEdit, onRemove, onCopy }) {
    const [currentPage, setCurrentPage] = useState(1)

    const { pageItems, totalPages, safePage } = paginateLIFO(periods, currentPage, 6)

    return (
        <div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((period) => {
                    const totalIncome = period.incomes.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
                    const totalExpense = period.expenses.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
                    const result = totalIncome - totalExpense
                    const margin = totalIncome > 0 ? (result / totalIncome) * 100 : 0
                    const isPositive = result >= 0

                    return (
                        <Card key={period.id} className="flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
                            <CardHeader className="pb-2">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                    Período
                                </p>
                                <p className="text-lg font-semibold">{period.name}</p>
                                <p className={`text-3xl font-bold ${isPositive ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                                    {formatCurrency(result)}
                                </p>
                                <p className="text-xs text-muted-foreground">Resultado</p>
                            </CardHeader>
                            <CardContent className="space-y-1 pb-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Receitas</span>
                                    <span className="font-medium text-emerald-700 dark:text-emerald-400">{formatCurrency(totalIncome)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Despesas</span>
                                    <span className="font-medium text-red-700 dark:text-red-400">{formatCurrency(totalExpense)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Sobra a cada R$ 100</span>
                                    <span className="font-medium">{formatCurrency(margin)}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                                <Button className="w-full" onClick={() => onSelect(period.id)}>
                                    Detalhes
                                </Button>
                                <div className="flex flex-wrap gap-2 w-full justify-end">
                                    <Button variant="outline" size="sm" onClick={() => onEdit(period)}>
                                        <Pencil className="h-4 w-4" />
                                        Editar
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => onCopy && onCopy(period)}>
                                        <Copy className="h-4 w-4" />
                                        Copiar
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onRemove(period)}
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

export default PeriodList