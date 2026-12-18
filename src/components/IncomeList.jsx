import { formatCurrency } from '../utils/formatters'
import RowActions from './patterns/RowActions'
import StateWord from './patterns/StateWord'
import { formatDate } from '../utils/dates'
import { isReceivable, paidPart, remainingOf, whatsappChargeLink } from '../utils/receivables'
import { Button } from './ui/button'
import EmptyState from './EmptyState'
import useJustPaid from '../hooks/useJustPaid'
import { Check, MessageCircle, Pencil, Trash2, TrendingUp, Undo2 } from 'lucide-react'

// Mesma gramática da lista de gastos da casa (crítica de 2026-12-05): nome, valor à direita, uma palavra de
// estado e um gesto só ("Recebi"). Cobrar no WhatsApp, editar e apagar ficam em "Opções".
function IncomeList({ incomes, onEdit, onRemove, onAddNew, onMarkReceived, onUnmarkReceived }) {
    const [justReceived, setJustReceived] = useJustPaid()
    if (!incomes?.length) {
        return (
            <EmptyState
                icon={TrendingUp}
                title="Nenhuma venda ainda"
                description="Anote a primeira venda deste mês, ou use o “Anotar venda ou gasto” acima."
                actionLabel="Adicionar venda"
                onAction={onAddNew}
            />
        )
    }

    return (
        <ul className="divide-y" aria-label="Vendas do mês">
            {incomes.map((income) => {
                const fiado = isReceivable(income)
                const actions = (
                    <RowActions
                        name={income.description}
                        items={[
                            ...(fiado ? [{ label: 'Cobrar no WhatsApp', icon: MessageCircle, onSelect: () => window.open(whatsappChargeLink(income), '_blank', 'noreferrer') }] : []),
                            { label: 'Editar', icon: Pencil, onSelect: () => onEdit(income) }
                        ]}
                        destructive={{ label: 'Apagar', icon: Trash2, onSelect: () => onRemove(income) }}
                    />
                )
                const showDone = !fiado && justReceived === income.id
                return (
                    <li key={income.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1">
                            <div className="contents">
                                <p className="col-start-1 row-start-1 font-medium [overflow-wrap:anywhere]">
                                    {income.description}
                                    {income.customer ? <span className="text-muted-foreground"> · {income.customer}</span> : null}
                                </p>
                                <p className="col-start-1 row-start-2 mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground tabular-nums">
                                    {income.date && <span>{formatDate(income.date)}</span>}
                                    {income.tag && <span>{income.tag}</span>}
                                    {fiado && paidPart(income) > 0 && <span>já recebeu {formatCurrency(paidPart(income))}, falta {formatCurrency(remainingOf(income))}</span>}
                                    {(fiado || showDone) && <StateWord state={fiado ? 'receber' : 'recebida'} />}
                                </p>
                            </div>
                            <div className="contents">
                                <p className="col-start-2 row-start-1 text-right font-semibold tabular-nums">{formatCurrency(Number(income.value) || 0)}</p>
                                {!fiado && !showDone && <div className="col-start-2 row-start-2 justify-self-end">{actions}</div>}
                            </div>
                        </div>
                        {fiado && (
                            <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                                <Button
                                    variant="outline"
                                    className="min-h-11 flex-[1_0_auto] whitespace-nowrap border-success/50 bg-success/10 text-success hover:bg-success/15 hover:text-success sm:flex-none"
                                    onClick={() => { onMarkReceived(income); setJustReceived(income.id) }}
                                    aria-label={`Recebi tudo: ${income.description}`}
                                >
                                    <Check className="size-4" aria-hidden />
                                    Recebi tudo
                                </Button>
                                {actions}
                            </div>
                        )}
                        {showDone && (
                            <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
                                <p role="status" aria-label={`${income.description}: recebida.`} className="flex min-h-11 flex-1 items-center gap-1.5 font-semibold text-success">
                                    <Check className="size-4 shrink-0" aria-hidden />
                                    Feito.
                                </p>
                                {onUnmarkReceived && (
                                    <Button variant="outline" className="min-h-11" onClick={() => { onUnmarkReceived(income); setJustReceived(null) }} aria-label={`Desfazer: ${income.description} volta a falta receber`}>
                                        <Undo2 className="size-4" aria-hidden />
                                        Desfazer
                                    </Button>
                                )}
                                {actions}
                            </div>
                        )}
                    </li>
                )
            })}
        </ul>
    )
}

export default IncomeList
