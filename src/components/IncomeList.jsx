import { Button } from './ui/button'
import { formatCurrency } from '../utils/formatters'
import { formatDate } from '../utils/dates'
import { isReceivable } from '../utils/receivables'
import { Badge } from './ui/badge'
import ReceivableActions from './ReceivableActions'
import EmptyState from './EmptyState'
import { TrendingUp, Pencil, Trash2 } from 'lucide-react'

function IncomeList({ incomes, onEdit, onRemove, onAddNew, onMarkReceived }) {
    if (!incomes?.length) {
        return (
            <EmptyState
                icon={TrendingUp}
                title="Nenhuma receita registrada"
                description="Adicione receitas para acompanhar o desempenho do período."
                actionLabel="Adicionar Receita"
                onAction={onAddNew}
            />
        )
    }

    return (
        <div className="space-y-3">
            {incomes.map((income) => (
                <div key={income.id} className="flex items-center justify-between gap-3">
                    <div>
                        <div className="font-medium flex items-center gap-2">
                            {income.description}
                            {isReceivable(income) && (
                                <Badge variant="outline" className="border-yellow-500 text-yellow-800 dark:text-yellow-400">
                                    Fiado{income.customer ? ` · ${income.customer}` : ''}
                                </Badge>
                            )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {formatCurrency(Number(income.value) || 0)}
                            {income.date && ` · ${formatDate(income.date)}`}
                            {income.tag && ` · ${income.tag}`}
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">
                        {isReceivable(income) && (
                            <ReceivableActions income={income} onMarkReceived={onMarkReceived} />
                        )}
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onEdit(income)}
                        >
                            <Pencil className="h-4 w-4" />
                            Editar
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onRemove(income)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                            <Trash2 className="h-4 w-4" />
                            Apagar
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default IncomeList
