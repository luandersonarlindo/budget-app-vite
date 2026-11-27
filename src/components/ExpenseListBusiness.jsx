import { Button } from './ui/button'
import { formatCurrency } from '../utils/formatters'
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
                actionLabel="Adicionar Despesa"
                onAction={onAddNew}
            />
        )
    }

    return (
        <div className="space-y-3">
            {expenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between gap-3">
                    <div>
                        <div className="font-medium">{expense.description}</div>
                        <div className="text-sm text-muted-foreground">
                            {formatCurrency(Number(expense.value) || 0)}
                            {expense.date && ` · ${formatDate(expense.date)}`}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onEdit(expense)}
                        >
                            <Pencil className="h-4 w-4" />
                            Editar
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onRemove(expense)}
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

export default ExpenseListBusiness
