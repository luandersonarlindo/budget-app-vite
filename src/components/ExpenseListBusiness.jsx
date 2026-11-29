import { formatCurrency } from '../utils/formatters'
import RowActions from './patterns/RowActions'
import { formatDate } from '../utils/dates'
import EmptyState from './EmptyState'
import { TrendingDown, Pencil, Trash2 } from 'lucide-react'

function ExpenseListBusiness({ expenses, onEdit, onRemove, onAddNew }) {
    if (!expenses?.length) {
        return (
            <EmptyState
                icon={TrendingDown}
                title="Nenhuma despesa registrada"
                description="Adicione despesas para manter o controle do período."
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
                        <div className="font-medium">{expense.description}</div>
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
