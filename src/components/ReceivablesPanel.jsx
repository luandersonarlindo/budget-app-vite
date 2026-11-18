import { HandCoins } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ReceivableActions from './ReceivableActions'
import { formatCurrency } from '../utils/formatters'
import { formatDate } from '../utils/dates'
import { listReceivables, sumValues } from '../utils/receivables'

// "Quem me deve": vendas fiado de todos os períodos, com cobrança pelo WhatsApp.
function ReceivablesPanel({ periods, onMarkReceived }) {
    const receivables = listReceivables(periods)
    if (receivables.length === 0) return null

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <HandCoins className="h-4 w-4" />
                    Quem me deve: {formatCurrency(sumValues(receivables))}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="divide-y">
                    {receivables.map((income) => (
                        <li key={income.id} className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center sm:justify-between">
                            <div className="text-sm">
                                <span className="font-medium">{income.customer || 'Cliente sem nome'}</span>
                                {' · '}{formatCurrency(Number(income.value) || 0)}
                                <span className="block text-xs text-muted-foreground">
                                    {income.description}
                                    {income.date && ` · ${formatDate(income.date)}`}
                                    {` · ${income.periodName}`}
                                </span>
                            </div>
                            <ReceivableActions
                                income={income}
                                onMarkReceived={() => onMarkReceived(income.periodId, income.id)}
                            />
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export default ReceivablesPanel
