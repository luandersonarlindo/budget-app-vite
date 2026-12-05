import { formatCurrency } from '../utils/formatters'
import RowActions from './patterns/RowActions'
import { formatDate } from '../utils/dates'
import EmptyState from './EmptyState'
import { Badge } from './ui/badge'
import { TrendingDown, Pencil, Trash2 } from 'lucide-react'

function ExpenseListBusiness({ expenses, onEdit, onRemove, onAddNew }) {
    if (!expenses?.length) {
        return (
            <EmptyState
                icon={TrendingDown}
                title="Nenhum gasto ainda"
                description="Anote o que o negócio gastou: material, embalagem, gás."
                actionLabel="Adicionar gasto"
                onAction={onAddNew}
            />
        )
    }

    return (
        <div className="divide-y">
            {expenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div>
                        <div className="font-medium flex flex-wrap items-center gap-2">
                            {expense.description}
                            {expense.kind === 'retirada' && <Badge variant="outline">Para casa · não é gasto</Badge>}
                            {expense.kind === 'taxa' && <Badge variant="outline">Taxa da maquininha</Badge>}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {formatCurrency(Number(expense.value) || 0)}
                            {expense.date && ` · ${formatDate(expense.date)}`}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <RowActions
                            name={expense.description}
                            items={[{ label: 'Editar', icon: Pencil, onSelect: () => onEdit(expense) }]}
                            destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(expense) }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ExpenseListBusiness
