import { CreditCard } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { formatCurrency } from '../../utils/formatters'
import { installmentLabel, remainingAfter } from '../../utils/installments'

// Parcelas do mês e o saldo devedor de cada compra (RF-15).
function InstallmentsPanel({ budget }) {
    const items = (budget?.categories || []).flatMap((category) => category.expenses || []).filter((expense) => installmentLabel(expense))
    if (items.length === 0) return null
    const total = items.reduce((sum, expense) => sum + remainingAfter(expense), 0)

    return (
        <Card className="mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <CreditCard className="h-4 w-4" />
                    Ainda falta pagar {formatCurrency(total)} em parcelas
                </CardTitle>
                <p className="text-sm text-muted-foreground">Sem contar a parcela deste mês.</p>
            </CardHeader>
            <CardContent>
                <ul className="divide-y">
                    {items.map((expense) => (
                        <li key={expense.id} className="flex justify-between gap-2 py-1.5 text-sm">
                            <span>
                                {expense.description}
                                <span className="block text-xs text-muted-foreground">
                                    Parcela {installmentLabel(expense)} · {formatCurrency(Number(expense.value) || 0)} por mês
                                </span>
                            </span>
                            <span className="shrink-0 font-medium">
                                {remainingAfter(expense) > 0 ? `faltam ${formatCurrency(remainingAfter(expense))}` : 'última'}
                            </span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export default InstallmentsPanel
