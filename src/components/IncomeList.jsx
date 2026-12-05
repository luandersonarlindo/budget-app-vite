import { formatCurrency } from '../utils/formatters'
import RowActions from './patterns/RowActions'
import { formatDate } from '../utils/dates'
import { isReceivable, paidPart, remainingOf } from '../utils/receivables'
import { Badge } from './ui/badge'
import ReceivableActions from './ReceivableActions'
import EmptyState from './EmptyState'
import { TrendingUp, Pencil, Trash2 } from 'lucide-react'

function IncomeList({ incomes, onEdit, onRemove, onAddNew, onMarkReceived }) {
    if (!incomes?.length) {
        return (
            <EmptyState
                icon={TrendingUp}
                title="Nenhuma venda ainda"
                description="Anote a primeira venda deste período, ou use o “Anotar venda ou gasto” acima."
                actionLabel="Adicionar venda"
                onAction={onAddNew}
            />
        )
    }

    return (
        <div className="divide-y">
            {incomes.map((income) => (
                <div key={income.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="min-w-0">
                        <div className="font-medium flex flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
                            {income.description}
                            {isReceivable(income) && (
                                <Badge variant="outline" className="max-w-full whitespace-normal border-warning/40 text-warning">
                                    Fiado{income.customer ? ` · ${income.customer}` : ''}
                                </Badge>
                            )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {formatCurrency(Number(income.value) || 0)}
                            {income.date && ` · ${formatDate(income.date)}`}
                            {income.tag && ` · ${income.tag}`}
                            {isReceivable(income) && paidPart(income) > 0 && ` · já recebeu ${formatCurrency(paidPart(income))}, falta ${formatCurrency(remainingOf(income))}`}
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:justify-end">
                        {isReceivable(income) && (
                            <ReceivableActions income={income} onMarkReceived={onMarkReceived} />
                        )}
                        <RowActions
                            name={income.description}
                            items={[{ label: 'Editar', icon: Pencil, onSelect: () => onEdit(income) }]}
                            destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(income) }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default IncomeList
