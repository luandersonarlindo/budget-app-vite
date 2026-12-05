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
                <div key={expense.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="min-w-0">
                        <div className="font-medium flex flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
                            {expense.description}
                            {expense.kind === 'retirada' && <Badge variant="outline" className="max-w-full whitespace-normal">Para casa · não é gasto</Badge>}
                            {expense.kind === 'taxa' && <Badge variant="outline" className="max-w-full whitespace-normal">Taxa da maquininha</Badge>}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {formatCurrency(Number(expense.value) || 0)}
                            {expense.date && ` · ${formatDate(expense.date)}`}
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:justify-end">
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
