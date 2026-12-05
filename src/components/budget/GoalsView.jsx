import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowLeft, Flag, PiggyBank, Trash2 } from 'lucide-react'
import PageHeader from '../patterns/PageHeader'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Progress } from '../ui/progress'
import ConfirmDialog from '../ui/confirm-dialog'
import { formatCurrency, maskCurrency, parseUserValue } from '../../utils/formatters'
import { formatDate, todayISO } from '../../utils/dates'
import { goalForecast, useGoals } from '../../utils/goals'
import { isDebt } from '../../utils/debts'

function forecastText(forecast) {
    if (forecast.done) return 'Meta batida! 🎉'
    if (!forecast.month) return `Faltam ${formatCurrency(forecast.left)}. Guarde a primeira parte ou diga quanto pretende guardar por mês para ver em que mês chega.`
    const [name, year] = forecast.label.split(' ')
    const how = forecast.source === 'plano' ? `Guardando ${formatCurrency(forecast.pace)} por mês` : `No seu ritmo (${formatCurrency(forecast.pace)} por mês)`
    return `Faltam ${formatCurrency(forecast.left)}. ${how}, chega em ${name} de ${year}.`
}

function NewGoal({ onSave, onCancel }) {
    const [name, setName] = useState('')
    const [target, setTarget] = useState('')
    const [monthly, setMonthly] = useState('')
    const [error, setError] = useState(null)
    return (
        <form
            className="space-y-3"
            onSubmit={(event) => {
                event.preventDefault()
                const value = parseUserValue(target)
                if (!name.trim()) return setError('Dê um nome para a meta. Ex.: Moto, Geladeira nova.')
                if (!(value > 0)) return setError('Escreva quanto precisa juntar.')
                onSave({ name: name.trim(), target: value, monthly: parseUserValue(monthly) > 0 ? parseUserValue(monthly) : 0 })
            }}
        >
            <div>
                <Label className="mb-1" htmlFor="goal-name">Para quê?</Label>
                <Input id="goal-name" placeholder="Ex.: Moto, Geladeira, Reserva" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <Label className="mb-1" htmlFor="goal-target">Quanto precisa juntar (R$)</Label>
                    <Input id="goal-target" inputMode="numeric" placeholder="0,00" value={target} onChange={(e) => setTarget(maskCurrency(e.target.value))} />
                </div>
                <div>
                    <Label className="mb-1" htmlFor="goal-monthly">Quanto pretende guardar por mês (opcional)</Label>
                    <Input id="goal-monthly" inputMode="numeric" placeholder="0,00" value={monthly} onChange={(e) => setMonthly(maskCurrency(e.target.value))} />
                </div>
            </div>
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
            <div className="flex gap-2">
                <Button type="submit">Criar a meta</Button>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
            </div>
        </form>
    )
}

function GoalCard({ goal, today, canLogInMonth, onDeposit, onRemoveDeposit, onRemove }) {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState('')
    const [inMonth, setInMonth] = useState(canLogInMonth)
    const forecast = goalForecast(goal, today)
    const last = (goal.deposits || []).slice(-3).reverse()
    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between gap-2 text-base">
                    <span className="flex items-center gap-2"><Flag className="h-4 w-4 text-primary" aria-hidden />{goal.name}</span>
                    <Button size="sm" variant="ghost" aria-label={`Apagar a meta ${goal.name}`} onClick={onRemove}><Trash2 className="h-4 w-4" /></Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <p className="text-sm tabular-nums">
                    Guardou <strong>{formatCurrency(forecast.saved)}</strong> de {formatCurrency(Number(goal.target) || 0)}
                </p>
                <Progress value={forecast.pct} aria-label={`${Math.round(forecast.pct)}% da meta`} />
                <p role="status" className={`text-sm ${forecast.done ? 'font-medium text-success' : ''}`}>{forecastText(forecast)}</p>

                {open ? (
                    <form
                        className="space-y-2"
                        onSubmit={(event) => {
                            event.preventDefault()
                            const number = parseUserValue(value)
                            if (!(number > 0)) return
                            onDeposit(number, inMonth)
                            setOpen(false)
                            setValue('')
                        }}
                    >
                        <div className="flex flex-wrap items-end gap-2">
                            <div>
                                <Label className="mb-1 text-xs" htmlFor={`dep-${goal.id}`}>Quanto guardou (R$)</Label>
                                <Input id={`dep-${goal.id}`} className="w-32" inputMode="numeric" placeholder="0,00" autoFocus value={value} onChange={(e) => setValue(maskCurrency(e.target.value))} />
                            </div>
                            <Button type="submit" size="sm">Salvar</Button>
                            <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
                        </div>
                        {canLogInMonth && (
                            <div className="flex items-start gap-2">
                                <Checkbox id={`dep-month-${goal.id}`} checked={inMonth} onCheckedChange={(v) => setInMonth(v === true)} />
                                <Label htmlFor={`dep-month-${goal.id}`} className="text-sm font-normal">Anotar também no mês, em "Guardar" (sai da sobra do mês)</Label>
                            </div>
                        )}
                    </form>
                ) : (
                    !forecast.done && <Button size="sm" onClick={() => setOpen(true)}><PiggyBank className="h-4 w-4" />Guardei</Button>
                )}

                {last.length > 0 && (
                    <ul className="space-y-1 border-t pt-2 text-xs text-muted-foreground">
                        {last.map((deposit) => (
                            <li key={deposit.id} className="flex items-center justify-between gap-2">
                                <span>{formatDate(deposit.date)} · {formatCurrency(deposit.value)}</span>
                                <button type="button" className="underline" onClick={() => onRemoveDeposit(deposit.id)}>Desfazer</button>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    )
}

// RF-17: metas de economia, começando simples (S2-10): quanto falta e em que mês chego.
function GoalsView({ onBack, canLogInMonth, onLogInMonth, onUnlogInMonth }) {
    const { goals: saved, addGoal, removeGoal, addDeposit, removeDeposit } = useGoals()
    // As dívidas (RF-63) moram na mesma chave; aqui só as metas.
    const goals = saved.filter((goal) => !isDebt(goal))
    const [creating, setCreating] = useState(false)
    const [toRemove, setToRemove] = useState(null)
    const today = todayISO()

    return (
        <div className="space-y-4">
            <PageHeader
                title="Metas"
                description="Para o que você está juntando: quanto falta e em que mês chega."
                className="mb-2"
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os meses
                    </Button>
                )}
                action={!creating ? <Button onClick={() => setCreating(true)}>Nova meta</Button> : null}
            />

            {creating && (
                <Card>
                    <CardContent className="pt-6">
                        <NewGoal onCancel={() => setCreating(false)} onSave={(goal) => { addGoal(goal); setCreating(false) }} />
                    </CardContent>
                </Card>
            )}

            {goals.length === 0 && !creating && (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    Nenhuma meta ainda. Crie uma (a moto, a geladeira, uma reserva) e anote cada vez que guardar.
                </p>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {goals.map((goal) => (
                    <GoalCard
                        key={goal.id}
                        goal={goal}
                        today={today}
                        canLogInMonth={canLogInMonth}
                        onDeposit={(value, inMonth) => {
                            const link = inMonth ? onLogInMonth?.(goal.name, value) : null
                            addDeposit(goal.id, value, today, link || null)
                            toast.success(`Guardado: ${formatCurrency(value)} para ${goal.name}.`)
                        }}
                        onRemoveDeposit={(depositId) => {
                            // "Desfazer" tira dos dois lugares: da meta e do gasto "Meta: ..." no mês.
                            const deposit = (goal.deposits || []).find((d) => d.id === depositId)
                            if (deposit?.link) onUnlogInMonth?.(deposit.link)
                            removeDeposit(goal.id, depositId)
                        }}
                        onRemove={() => setToRemove(goal)}
                    />
                ))}
            </div>

            {toRemove && (
                <ConfirmDialog
                    open
                    title="Apagar a meta"
                    description={`Apagar "${toRemove.name}"? O que já foi anotado no mês continua lá.`}
                    onCancel={() => setToRemove(null)}
                    onConfirm={() => { removeGoal(toRemove.id); setToRemove(null) }}
                />
            )}
        </div>
    )
}

export default GoalsView
