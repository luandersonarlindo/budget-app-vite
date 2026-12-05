import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../patterns/PageHeader'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import ConfirmDialog from '../ui/confirm-dialog'
import FieldError from '../ui/field-error'
import { formatCurrency, maskCurrency, parseUserValue } from '../../utils/formatters'
import { todayISO } from '../../utils/dates'
import { debtPlan, useDebts } from '../../utils/debts'
import InstallmentsPanel from './InstallmentsPanel'

const money = (value) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(Number(value) || 0)
const parseRate = (text) => Number(String(text || '').replace(',', '.')) || 0

function DebtForm({ debt, onSave, onCancel }) {
    const [name, setName] = useState(debt?.name || '')
    const [balance, setBalance] = useState(debt ? money(debt.balance) : '')
    const [rate, setRate] = useState(debt ? String(debt.rate).replace('.', ',') : '')
    const [payment, setPayment] = useState(debt ? money(debt.payment) : '')
    const [error, setError] = useState(null)
    const prefix = debt ? `edit-${debt.id}` : 'debt'
    return (
        <form className="space-y-3" onSubmit={(event) => {
            event.preventDefault()
            if (!name.trim() || !(parseUserValue(balance) > 0) || !(parseUserValue(payment) > 0)) {
                setError('Escreva o nome, quanto deve hoje e quanto paga por mês.')
                return
            }
            onSave({ name: name.trim().slice(0, 60), balance: parseUserValue(balance), rate: parseRate(rate), payment: parseUserValue(payment) })
        }}>
            <div>
                <Label htmlFor={`${prefix}-name`} className="mb-1">Nome</Label>
                <Input id={`${prefix}-name`} value={name} maxLength={60} placeholder="Ex.: cartão, carnê da loja, empréstimo" onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
                <div>
                    <Label htmlFor={`${prefix}-balance`} className="mb-1">Quanto deve hoje (R$)</Label>
                    <Input id={`${prefix}-balance`} inputMode="numeric" value={balance} onChange={(e) => setBalance(maskCurrency(e.target.value))} />
                </div>
                <div>
                    <Label htmlFor={`${prefix}-rate`} className="mb-1">Juros por mês (%)</Label>
                    <Input id={`${prefix}-rate`} inputMode="decimal" value={rate} placeholder="Ex.: 12" onChange={(e) => setRate(e.target.value.replace(/[^\d,.]/g, '').slice(0, 6))} />
                    <p className="mt-1 text-xs text-muted-foreground">Está na fatura ou no contrato. Sem juros, deixe vazio.</p>
                </div>
                <div>
                    <Label htmlFor={`${prefix}-payment`} className="mb-1">Quanto paga por mês (R$)</Label>
                    <Input id={`${prefix}-payment`} inputMode="numeric" value={payment} onChange={(e) => setPayment(maskCurrency(e.target.value))} />
                </div>
            </div>
            <FieldError message={error} />
            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
                <Button type="submit">{debt ? 'Salvar' : 'Anotar a dívida'}</Button>
            </div>
        </form>
    )
}

function DebtCard({ item, ranked, canLogInMonth, onPay, onEdit, onRemove }) {
    const { debt } = item
    const [paying, setPaying] = useState(false)
    const [value, setValue] = useState(money(debt.payment))
    const [inMonth, setInMonth] = useState(true)
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-2">
                <CardTitle className="text-base">
                    {ranked && <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground" aria-label={`${item.position}ª a pagar`}>{item.position}º</span>}
                    {debt.name}
                </CardTitle>
                <div className="flex shrink-0">
                    <Button variant="ghost" size="icon" aria-label={`Corrigir ${debt.name}`} onClick={onEdit}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={`Apagar ${debt.name}`} onClick={onRemove}><Trash2 className="h-4 w-4" /></Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
                <p>Deve <strong>{formatCurrency(debt.balance)}</strong>{debt.rate > 0 ? ` · ${String(debt.rate).replace('.', ',')}% de juros ao mês` : ' · sem juros'} · paga {formatCurrency(debt.payment)} por mês</p>
                <p role="status" className={item.never || item.growing ? 'font-medium text-destructive' : ''}>
                    {item.never
                        ? `Assim ela não acaba: os juros do mês (${formatCurrency(item.monthlyInterest)}) são maiores que o que você paga. Pague mais nela ou procure renegociar.`
                        : item.growing
                            ? `Hoje ela cresce: os juros do mês (${formatCurrency(item.monthlyInterest)}) passam do que você paga. Só acaba em ${item.endsLabel}, quando o dinheiro das outras vier para ela, com ${formatCurrency(item.interest)} de juros até lá.`
                        : item.months
                            ? `Acaba em ${item.endsLabel}${item.interest > 0 ? `, com ${formatCurrency(item.interest)} de juros até lá` : ''}.`
                            : 'Demora mais de 50 anos para acabar desse jeito.'}
                </p>
                {!paying ? (
                    <Button size="sm" onClick={() => setPaying(true)}>Paguei</Button>
                ) : (
                    <form className="space-y-2" onSubmit={(event) => {
                        event.preventDefault()
                        const amount = parseUserValue(value)
                        if (!(amount > 0)) return
                        onPay(amount, canLogInMonth && inMonth)
                        setPaying(false)
                    }}>
                        <div className="w-40">
                            <Label htmlFor={`pay-${debt.id}`} className="mb-1">Quanto pagou (R$)</Label>
                            <Input id={`pay-${debt.id}`} inputMode="numeric" value={value} onChange={(e) => setValue(maskCurrency(e.target.value))} />
                        </div>
                        {canLogInMonth && (
                            <div className="flex items-start gap-2">
                                <Checkbox id={`pay-month-${debt.id}`} checked={inMonth} onCheckedChange={(checked) => setInMonth(checked === true)} />
                                <Label htmlFor={`pay-month-${debt.id}`}>Anotar também no mês, em "Dívidas e parcelas"</Label>
                            </div>
                        )}
                        <div className="flex gap-2">
                            <Button type="submit" size="sm">Salvar</Button>
                            <Button type="button" size="sm" variant="ghost" onClick={() => setPaying(false)}>Cancelar</Button>
                        </div>
                    </form>
                )}
            </CardContent>
        </Card>
    )
}

// RF-63: dívidas com plano de quitação. Ordem: juros mais altos primeiro; o que fica livre vai para a próxima.
// Dívidas e parcelas num lugar só (docs/analise-essencia.md): as compras parceladas do mês vêm do próprio mês;
// a ordem "qual pagar primeiro" só aparece quando há duas ou mais dívidas com juros.
function DebtsView({ onBack, canLogInMonth, onLogInMonth, budget }) {
    const { debts, addDebt, updateDebt, removeDebt, pay } = useDebts()
    const [creating, setCreating] = useState(false)
    const [editing, setEditing] = useState(null)
    const [toRemove, setToRemove] = useState(null)
    const today = todayISO()
    const plan = debtPlan(debts, today)
    const paidOff = debts.filter((debt) => !(Number(debt.balance) > 0))

    return (
        <div className="space-y-4">
            <PageHeader
                title="Dívidas e parcelas"
                description="Quanto ainda falta e em que mês cada uma acaba."
                className="mb-2"
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os meses
                    </Button>
                )}
                action={!creating ? <Button onClick={() => setCreating(true)}>Anotar uma dívida</Button> : null}
            />

            {creating && (
                <Card><CardContent className="pt-6"><DebtForm onCancel={() => setCreating(false)} onSave={(debt) => { addDebt(debt); setCreating(false) }} /></CardContent></Card>
            )}

            {budget && <InstallmentsPanel budget={budget} />}

            {plan.items.length === 0 && !creating && (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    Compra parcelada se anota no mês, como "geladeira 3 de 12 250", e aparece aqui. Aqui você anota a dívida com juros
                    (cartão rotativo, empréstimo, carnê atrasado), com quanto paga por mês, para ver em que mês acaba.
                </p>
            )}

            {plan.items.length > 0 && (
                <div className="rounded-lg border bg-card p-4 text-sm">
                    <p>Dívidas com juros: deve <strong>{formatCurrency(plan.total)}</strong> e paga {formatCurrency(plan.monthly)} por mês.</p>
                    {plan.items.length > 1 && <p className="mt-1">
                        {plan.allEndsLabel
                            ? `Pagando nesta ordem, tudo acaba em ${plan.allEndsLabel}${plan.savedMonths > 0 ? `, ${plan.savedMonths} ${plan.savedMonths === 1 ? 'mês' : 'meses'} antes do que pagando cada uma no seu canto` : ''}.`
                            : 'Do jeito que está, alguma dívida não acaba. Veja o aviso no cartão dela.'}
                    </p>}
                    {plan.items.length > 1 && (
                        <p className="mt-1 text-muted-foreground">
                            Pague o combinado em todas. Quando uma acabar, ponha o que pagava nela na próxima da lista: a primeira é a de juros mais alto, a que mais cresce.
                        </p>
                    )}
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {plan.items.map((item) => (editing === item.debt.id ? (
                    <Card key={item.debt.id}><CardContent className="pt-6">
                        <DebtForm debt={item.debt} onCancel={() => setEditing(null)} onSave={(patch) => { updateDebt(item.debt.id, patch); setEditing(null) }} />
                    </CardContent></Card>
                ) : (
                    <DebtCard
                        key={item.debt.id}
                        item={item}
                        ranked={plan.items.length > 1}
                        canLogInMonth={canLogInMonth}
                        onEdit={() => setEditing(item.debt.id)}
                        onRemove={() => setToRemove(item.debt)}
                        onPay={(amount, logIt) => {
                            const link = logIt ? onLogInMonth?.(item.debt.name, amount) : null
                            pay(item.debt.id, amount, today, link || null)
                            toast.success(Number(item.debt.balance) - amount <= 0 ? `${item.debt.name}: acabou! 🎉` : `Pago: ${formatCurrency(amount)} em ${item.debt.name}.`)
                        }}
                    />
                )))}
            </div>

            {paidOff.length > 0 && (
                <p className="text-sm text-muted-foreground">Já pagas: {paidOff.map((debt) => debt.name).join(', ')}.</p>
            )}

            {toRemove && (
                <ConfirmDialog
                    open
                    title="Apagar a dívida"
                    description={`Apagar "${toRemove.name}" da lista? O que já foi anotado no mês continua lá.`}
                    onCancel={() => setToRemove(null)}
                    onConfirm={() => { removeDebt(toRemove.id); setToRemove(null) }}
                />
            )}
        </div>
    )
}

export default DebtsView
