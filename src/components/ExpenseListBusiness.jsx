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
        <ul className="divide-y" aria-label="Gastos do mês">
            {expenses.map((expense) => (
                <li key={expense.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 py-3 first:pt-0 last:pb-0">
                    <div className="contents">
                        <p className="col-start-1 row-start-1 flex flex-wrap items-center gap-2 font-medium [overflow-wrap:anywhere]">
                            {expense.description}
                            {expense.kind === 'retirada' && <Badge variant="outline" className="max-w-full whitespace-normal">Para casa · não é gasto</Badge>}
                            {expense.kind === 'taxa' && <Badge variant="outline" className="max-w-full whitespace-normal">Taxa da maquininha</Badge>}
                        </p>
                        {expense.date && <p className="col-start-1 row-start-2 mt-0.5 text-sm text-muted-foreground tabular-nums">{formatDate(expense.date)}</p>}
                    </div>
                    <div className="contents">
                        <p className="col-start-2 row-start-1 text-right font-semibold tabular-nums">{formatCurrency(Number(expense.value) || 0)}</p>
                        <div className="col-start-2 row-start-2 justify-self-end"><RowActions
                            name={expense.description}
                            items={[{ label: 'Editar', icon: Pencil, onSelect: () => onEdit(expense) }]}
                            destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(expense) }}
                        /></div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default ExpenseListBusiness
