import { formatCurrency } from '../utils/formatters'
import RowActions from './patterns/RowActions'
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
                title="Nenhuma venda ainda"
                description="Anote a primeira venda deste período, ou use o lançamento rápido acima."
                actionLabel="Adicionar venda"
                onAction={onAddNew}
            />
        )
    }

    return (
        <div className="divide-y">
            {incomes.map((income) => (
                <div key={income.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div>
                        <div className="font-medium flex items-center gap-2">
                            {income.description}
                            {isReceivable(income) && (
                                <Badge variant="outline" className="border-warning/40 text-warning">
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
