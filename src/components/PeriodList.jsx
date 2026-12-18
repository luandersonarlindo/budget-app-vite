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
                    const isPositive = result >= 0

                    return (
                        <Card key={period.id} className="flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
                            <CardHeader className="pb-2">
                                <h2 className="text-lg font-semibold">{period.name}</h2>
                                <p className="text-sm text-muted-foreground">{isPositive ? 'Lucrei' : 'Gastei mais do que vendi'}</p>
                                <p className={`numeral mt-1 text-[min(2.25rem,10vw)] ${isPositive ? 'text-success' : 'text-destructive'}`}>
                                    {formatCurrency(Math.abs(result))}
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-1 pb-3">
                                <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                                    <span className="text-muted-foreground">Vendi</span>
                                    <span className="font-medium tabular-nums">{formatCurrency(totalIncome)}</span>
                                </div>
                                <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                                    <span className="text-muted-foreground">Gastei</span>
                                    <span className="font-medium tabular-nums">{formatCurrency(totalExpense)}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                                <div className="flex w-full flex-wrap items-center gap-2">

                                    <Button variant="secondary" className="flex-1 basis-40" onClick={() => onSelect(period.id)}>

                                        Abrir o mês

                                    </Button>

                                    <RowActions

                                        name={period.name}

                                        items={[

                                            { label: 'Editar', icon: Pencil, onSelect: () => onEdit(period) },

                                            { label: 'Copiar para o próximo mês', icon: Copy, onSelect: () => onCopy && onCopy(period) }

                                        ]}

                                        destructive={{ label: 'Apagar o mês', icon: Trash2, onSelect: () => onRemove(period) }}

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