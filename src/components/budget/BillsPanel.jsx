import { AlertTriangle, CalendarClock, PiggyBank, Wallet } from 'lucide-react'
import SummaryCard from '../patterns/SummaryCard'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { formatCurrency } from '../../utils/formatters'
import { formatDate, todayISO } from '../../utils/dates'
import { getBillsSummary } from '../../utils/expenseCalculations'

function BillLine({ expense, late }) {
    return (
        <li className="flex justify-between gap-2 text-sm">
            <span className={late ? 'text-destructive' : ''}>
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
                <div className="grid gap-3 sm:grid-cols-2">
                    <SummaryCard
                        icon={Wallet}
                        className="bg-muted/30 shadow-none"
                        label="Ainda falta pagar"
                        value={formatCurrency(aPagar)}
                        text={`${quantidadeAPagar} conta${quantidadeAPagar !== 1 ? 's' : ''} pendente${quantidadeAPagar !== 1 ? 's' : ''}`}
                    />
                    <SummaryCard
                        icon={PiggyBank}
                        label="Sobra depois de pagar tudo"
                        value={formatCurrency(sobra)}
                        tone={sobra < 0 ? 'destructive' : 'success'}
                        className="bg-muted/30 shadow-none"
                    />
                </div>

                {vencidas.length > 0 && (
                    <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3">
                        <p className="mb-2 flex items-center gap-1 text-sm font-medium text-destructive">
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
