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

    // Mesma gramática da lista da casa: nome, valor à direita, "Opções" embaixo do valor.
    return (
        <ul className="divide-y" aria-label="Gastos do período">
            {expenses.map((expense) => (
                <li key={expense.id} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-[9rem] flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-medium [overflow-wrap:anywhere]">
                            {expense.description}
                            {expense.kind === 'retirada' && <Badge variant="outline" className="max-w-full whitespace-normal">Para casa · não é gasto</Badge>}
                            {expense.kind === 'taxa' && <Badge variant="outline" className="max-w-full whitespace-normal">Taxa da maquininha</Badge>}
                        </p>
                        {expense.date && <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">{formatDate(expense.date)}</p>}
                    </div>
                    <div className="ml-auto flex shrink-0 flex-col items-end gap-1">
                        <p className="font-semibold tabular-nums">{formatCurrency(Number(expense.value) || 0)}</p>
                        <RowActions
                            name={expense.description}
                            items={[{ label: 'Editar', icon: Pencil, onSelect: () => onEdit(expense) }]}
                            destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(expense) }}
                        />
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default ExpenseListBusiness
