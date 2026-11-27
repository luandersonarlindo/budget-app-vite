import { AlertTriangle, CalendarClock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { formatCurrency } from '../../utils/formatters'
import { formatDate, todayISO } from '../../utils/dates'
import { getBillsSummary } from '../../utils/expenseCalculations'

function BillLine({ expense, late }) {
    return (
        <li className="flex justify-between gap-2 text-sm">
            <span className={late ? 'text-red-600 dark:text-red-400' : ''}>
                {formatDate(expense.date)} · {expense.description}
            </span>
            <span className="font-medium shrink-0">{formatCurrency(Number(expense.value) || 0)}</span>
        </li>
    )
}

function BillsPanel({ budget }) {
    const { vencidas, proximas, aPagar, quantidadeAPagar, sobra } = getBillsSummary(budget, todayISO())

    return (
        <Card className="mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <CalendarClock className="h-4 w-4" />
                    Contas a pagar
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs text-muted-foreground">Ainda falta pagar</p>
                        <p className="text-xl font-semibold">{formatCurrency(aPagar)}</p>
                        <p className="text-xs text-muted-foreground">
                            {quantidadeAPagar} conta{quantidadeAPagar !== 1 ? 's' : ''} pendente{quantidadeAPagar !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Sobra depois de pagar tudo</p>
                        <p className={`text-xl font-semibold ${sobra < 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                            {formatCurrency(sobra)}
                        </p>
                    </div>
                </div>

                {vencidas.length > 0 && (
                    <div className="rounded-md border border-red-500/40 bg-red-500/5 p-3">
                        <p className="mb-2 flex items-center gap-1 text-sm font-medium text-red-600 dark:text-red-400">
                            <AlertTriangle className="h-4 w-4" />
                            Vencidas ({vencidas.length})
                        </p>
                        <ul className="space-y-1">
                            {vencidas.map((expense) => <BillLine key={expense.id} expense={expense} late />)}
                        </ul>
                    </div>
                )}

                {proximas.length > 0 && (
                    <div className="rounded-md border p-3">
                        <p className="mb-2 text-sm font-medium">Vencem nos próximos 7 dias</p>
                        <ul className="space-y-1">
                            {proximas.map((expense) => <BillLine key={expense.id} expense={expense} />)}
                        </ul>
                    </div>
                )}

                {vencidas.length === 0 && proximas.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        Nenhuma conta pendente vence nos próximos 7 dias. Quando pagar, mude o status para "Pago".
                    </p>
                )}
            </CardContent>
        </Card>
    )
}

export default BillsPanel
