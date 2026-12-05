import { useState } from 'react'
import { businessExpenses } from '../utils/businessMath'
import RowActions from './patterns/RowActions'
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
                    const totalExpense = businessExpenses(period.expenses).reduce((sum, item) => sum + (Number(item.value) || 0), 0)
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
                                <p className={`text-3xl font-bold ${isPositive ? 'text-success' : 'text-destructive'}`}>
                                    {formatCurrency(result)}
                                </p>
                                <p className="text-xs text-muted-foreground">Resultado</p>
                            </CardHeader>
                            <CardContent className="space-y-1 pb-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Receitas</span>
                                    <span className="font-medium text-success">{formatCurrency(totalIncome)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Despesas</span>
                                    <span className="font-medium text-destructive">{formatCurrency(totalExpense)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Sobra a cada R$ 100</span>
                                    <span className="font-medium">{formatCurrency(margin)}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                                <div className="flex w-full items-center gap-2">

                                    <Button className="flex-1" onClick={() => onSelect(period.id)}>

                                        Abrir o período

                                    </Button>

                                    <RowActions

                                        name={period.name}

                                        items={[

                                            { label: 'Editar', icon: Pencil, onSelect: () => onEdit(period) },

                                            { label: 'Copiar', icon: Copy, onSelect: () => onCopy && onCopy(period) }

                                        ]}

                                        destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(period) }}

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

export default PeriodList