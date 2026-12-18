import { AlertTriangle, CalendarClock, Check, ChevronRight, Undo2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { formatCurrency } from '../../utils/formatters'
import { todayISO } from '../../utils/dates'
import { getBillsSummary } from '../../utils/expenseCalculations'
import useJustPaid from '../../hooks/useJustPaid'

// "13/12" no ano corrente; o ano só aparece na virada ("02/01/2027"), para a linha ficar curta.
function shortDate(iso, today) {
    const [year, month, day] = iso.split('-')
    return year === today.slice(0, 4) ? `${day}/${month}` : `${day}/${month}/${year}`
}

// Uma conta a pagar, com o "Paguei" ao lado (crítica de 2026-12-05: a aba listava só o total).
function BillLine({ expense, late, onPay, today }) {
    return (
        <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
            <span className="min-w-[10rem] flex-1">
                <span className="block font-medium">{expense.description}</span>
                <span className={`block text-sm tabular-nums ${late ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {expense.date ? `${late ? 'Venceu' : 'Vence'} ${shortDate(expense.date, today)}` : 'Sem data'} · {formatCurrency(Number(expense.value) || 0)}
                </span>
            </span>
            {onPay && (
                <Button variant="success" className="min-h-11" onClick={() => onPay(expense)} aria-label={`Paguei: ${expense.description}`}>
                    <Check className="size-4" aria-hidden />
                    Paguei
                </Button>
            )}
        </li>
    )
}

function BillGroup({ title, tone, icon: Icon, list, late, onPay, today, collapsed, onPayAll }) {
    if (list.length === 0) return null
    const lines = list.map((expense) => <BillLine key={expense.id} expense={expense} late={late} onPay={onPay} today={today} />)
    // Muitas contas: o que ainda está longe fica recolhido, como as listas por tipo (rodada 3, 6 especialistas).
    if (collapsed) {
        return (
            <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-destaque [&::-webkit-details-marker]:hidden">
                    <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden />
                    {title} ({list.length})
                </summary>
                <ul className="divide-y">{lines}</ul>
            </details>
        )
    }
    return (
        <div>
            <p className={`mb-1 flex items-center gap-1 font-semibold ${tone || ''}`}>
                {Icon && <Icon className="h-4 w-4" aria-hidden />}
                {title} ({list.length})
            </p>
            <ul className="divide-y">
                {lines}
            </ul>
            {onPayAll && (
                <Button variant="outline" className="mt-2 min-h-11" onClick={onPayAll}>
                    <Check className="size-4" aria-hidden />
                    Paguei as {list.length} vencidas
                </Button>
            )}
        </div>
    )
}

function BillsPanel({ budget, onPay, onUnpay, onPayMany, onUnpayMany }) {
    const today = todayISO()
    const { vencidas, proximas, depois, quantidadeAPagar, aPagar } = getBillsSummary(budget, today)
    // A conta paga sai da lista; a confirmação fica no topo do cartão, com Desfazer.
    const [justPaid, setJustPaid] = useJustPaid()
    const pay = onPay && ((expense) => { onPay(expense); setJustPaid(expense) })
    // Crítica de 2026-12-18: com 2 ou mais vencidas, um toque paga todas (e "Desfazer" volta todas); a confirmação diz quantas e quanto.
    const payOverdue = onPayMany && vencidas.length >= 2 && (() => {
        onPayMany(vencidas)
        setJustPaid({ description: `${vencidas.length} contas vencidas`, value: vencidas.reduce((sum, item) => sum + (Number(item.value) || 0), 0), batch: vencidas })
    })
    const undoPaid = (paid) => {
        if (paid.batch) onUnpayMany?.(paid.batch)
        else onUnpay?.(paid)
        setJustPaid(null)
    }
    // Sem nada a pagar, o bloco some; fica só enquanto mostra a confirmação da última conta paga.
    if (quantidadeAPagar === 0 && !justPaid) return null

    return (
        <Card className="mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <CalendarClock className="h-4 w-4" />
                    {/* Rodada 9: o total vem aqui, no único lugar de "Falta pagar" (antes também estava na faixa de cima). Vermelho só com conta vencida. */}
                    <span>Falta pagar: <span className={`tabular-nums ${vencidas.length > 0 ? 'text-destructive' : aPagar > 0 ? 'text-warning' : 'text-success'}`}>{formatCurrency(aPagar)}</span></span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div role="status" aria-live="polite" className="empty:hidden">
                    {justPaid && (
                        <div className="flex min-h-[4.5rem] flex-wrap items-center justify-between gap-2 rounded-md bg-success/10 px-3 py-2">
                            <p className="flex min-w-[10rem] flex-1 items-start gap-1.5 font-semibold text-success">
                                <Check className="mt-1 size-4 shrink-0" aria-hidden />
                                {justPaid.description}: {justPaid.batch ? 'pagas' : 'paga'} ({formatCurrency(Number(justPaid.value) || 0)}).{' '}
                                {aPagar > 0 ? `Falta pagar agora ${formatCurrency(aPagar)}.` : 'Nada mais a pagar.'}
                            </p>
                            {(onUnpay || justPaid.batch) && (
                                <Button variant="outline" className="min-h-11" onClick={() => undoPaid(justPaid)}>
                                    <Undo2 className="size-4" aria-hidden />
                                    Desfazer
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                <BillGroup title="Vencidas" tone="text-destructive" icon={AlertTriangle} list={vencidas} late onPay={pay} today={today} onPayAll={payOverdue} />
                <BillGroup title="Vencem nos próximos 7 dias" list={proximas} onPay={pay} today={today} />
                <BillGroup title="Depois de 7 dias" list={depois} onPay={pay} today={today} collapsed={vencidas.length + proximas.length > 0 && depois.length > 2} />

            </CardContent>
        </Card>
    )
}

export default BillsPanel
