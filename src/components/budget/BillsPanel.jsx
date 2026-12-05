import { AlertTriangle, CalendarClock, Check } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { formatCurrency } from '../../utils/formatters'
import { formatDate, todayISO } from '../../utils/dates'
import { getBillsSummary } from '../../utils/expenseCalculations'

// Uma conta a pagar, com o "Paguei" ao lado (crítica de 2026-12-05: a aba listava só o total).
function BillLine({ expense, late, onPay }) {
    return (
        <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
            <span className="min-w-0 flex-1">
                <span className="block font-medium">{expense.description}</span>
                <span className={`block text-sm tabular-nums ${late ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {expense.date ? `${late ? 'Venceu' : 'Vence'} ${formatDate(expense.date)}` : 'Sem data'} · {formatCurrency(Number(expense.value) || 0)}
                </span>
            </span>
            {onPay && (
                <Button className="min-h-11" onClick={() => onPay(expense)} aria-label={`Paguei: ${expense.description}`}>
                    <Check className="size-4" aria-hidden />
                    Paguei
                </Button>
            )}
        </li>
    )
}

function BillGroup({ title, tone, icon: Icon, list, late, onPay }) {
    if (list.length === 0) return null
    return (
        <div>
            <p className={`mb-1 flex items-center gap-1 font-semibold ${tone || ''}`}>
                {Icon && <Icon className="h-4 w-4" aria-hidden />}
                {title} ({list.length})
            </p>
            <ul className="divide-y">
                {list.map((expense) => <BillLine key={expense.id} expense={expense} late={late} onPay={onPay} />)}
            </ul>
        </div>
    )
}

function BillsPanel({ budget, onPay }) {
    const { vencidas, proximas, depois, aPagar, quantidadeAPagar } = getBillsSummary(budget, todayISO())

    return (
        <Card className="mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <CalendarClock className="h-4 w-4" />
                    Contas a pagar
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {quantidadeAPagar > 0 && (
                    <p className="text-sm text-muted-foreground tabular-nums">
                        Falta pagar {formatCurrency(aPagar)} em {quantidadeAPagar} conta{quantidadeAPagar !== 1 ? 's' : ''}.
                    </p>
                )}

                <BillGroup title="Vencidas" tone="text-destructive" icon={AlertTriangle} list={vencidas} late onPay={onPay} />
                <BillGroup title="Vencem nos próximos 7 dias" list={proximas} onPay={onPay} />
                <BillGroup title="Mais para frente" list={depois} onPay={onPay} />

                {quantidadeAPagar === 0 && (
                    <p className="text-sm text-muted-foreground">Nenhuma conta falta pagar neste mês.</p>
                )}
            </CardContent>
        </Card>
    )
}

export default BillsPanel
