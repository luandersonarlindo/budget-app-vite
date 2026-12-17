import { HandCoins } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ReceivableActions from './ReceivableActions'
import { formatCurrency } from '../utils/formatters'
import { formatDate } from '../utils/dates'
import { listReceivables, paidPart, remainingOf, sumRemaining } from '../utils/receivables'

// "Quem me deve": vendas fiado de todos os períodos, com cobrança pelo WhatsApp.
function ReceivablesPanel({ periods, onMarkReceived, onReceivePart }) {
    const receivables = listReceivables(periods)
    if (receivables.length === 0) return null

    return (
        <Card className="gap-3">
            <CardHeader className="pb-0">
                <CardTitle className="flex items-center gap-2 text-base">
                    <HandCoins className="h-4 w-4" />
                    Falta receber: {formatCurrency(sumRemaining(receivables))}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="divide-y">
                    {receivables.map((income) => (
                        <li key={income.id} className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center sm:justify-between">
                            <div className="text-sm">
                                <span className="font-medium">{income.customer || 'Cliente sem nome'}</span>
                                {' · '}{formatCurrency(remainingOf(income))}
                                {paidPart(income) > 0 && (
                                    <span className="text-muted-foreground"> (de {formatCurrency(Number(income.value) || 0)}; já recebeu {formatCurrency(paidPart(income))})</span>
                                )}
                                <span className="block text-xs text-muted-foreground">
                                    {income.description}
                                    {income.date && ` · ${formatDate(income.date)}`}
                                    {` · ${income.periodName}`}
                                </span>
                            </div>
                            <ReceivableActions
                                income={income}
                                onMarkReceived={() => onMarkReceived(income.periodId, income.id)}
                                onReceivePart={onReceivePart ? (item, value) => onReceivePart(income.periodId, item, value) : undefined}
                            />
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export default ReceivablesPanel
