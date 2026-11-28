import { useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { formatCurrency, maskCurrency, parseUserValue } from '../utils/formatters'
import { todayISO } from '../utils/dates'
import { PAYMENT_METHODS, closeDayIncomes, daysSinceLastSale, shouldOfferWeek } from '../utils/closeDay'

// RF-14: o total do dia em dois toques. Depois de dias sem anotar, oferece o total da semana
// (sem mostrar lista do que ficou para trás: na simulação 7, a lista de atrasos fazia a pessoa desistir).
function CloseDayCard({ periods, onSave }) {
    const today = todayISO()
    const offerWeek = shouldOfferWeek(periods, today)
    const [open, setOpen] = useState(false)
    const [scope, setScope] = useState('dia')
    const [values, setValues] = useState({})
    const [message, setMessage] = useState(null)

    function start(nextScope) {
        setScope(nextScope)
        setValues({})
        setMessage(null)
        setOpen(true)
    }

    function save() {
        const numbers = Object.fromEntries(Object.entries(values).map(([key, text]) => [key, parseUserValue(text) || 0]))
        const incomes = closeDayIncomes(numbers, today, scope)
        if (incomes.length === 0) {
            setMessage({ ok: false, text: 'Escreva pelo menos um valor.' })
            return
        }
        onSave(incomes)
        const total = incomes.reduce((sum, income) => sum + income.value, 0)
        setMessage({ ok: true, text: `✓ ${scope === 'semana' ? 'Semana' : 'Dia'} fechado: ${formatCurrency(total)} em vendas.` })
        setOpen(false)
    }

    return (
        <Card>
            <CardContent className="space-y-3 pt-6">
                <p className="flex items-center gap-2 font-medium">
                    <CalendarCheck className="h-4 w-4" />
                    Fechar o dia
                </p>
                {!open && (
                    <>
                        {offerWeek && (
                            <p className="text-sm">
                                Faz {daysSinceLastSale(periods, today)} dias que você não anota vendas. Sem problema: lance só o total da semana.
                            </p>
                        )}
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => start('dia')}>Fechar o dia de hoje</Button>
                            {offerWeek && (
                                <Button variant="outline" onClick={() => start('semana')}>Lançar o total da semana</Button>
                            )}
                        </div>
                    </>
                )}
                {open && (
                    <form
                        className="space-y-3"
                        onSubmit={(event) => {
                            event.preventDefault()
                            save()
                        }}
                    >
                        <p className="text-sm text-muted-foreground">
                            Quanto entrou {scope === 'semana' ? 'nesta semana' : 'hoje'} em cada forma? Deixe em branco o que não teve.
                        </p>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {PAYMENT_METHODS.map((method) => (
                                <div key={method.id}>
                                    <Label className="mb-2" htmlFor={`close-${method.id}`}>{method.label} (R$)</Label>
                                    <Input
                                        id={`close-${method.id}`}
                                        inputMode="numeric"
                                        placeholder="0,00"
                                        value={values[method.id] || ''}
                                        onChange={(event) => setValues((prev) => ({ ...prev, [method.id]: maskCurrency(event.target.value) }))}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button type="submit">{scope === 'semana' ? 'Salvar a semana' : 'Salvar o dia'}</Button>
                            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
                        </div>
                    </form>
                )}
                <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm font-medium ${message?.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}
                >
                    {message?.text}
                </p>
            </CardContent>
        </Card>
    )
}

export default CloseDayCard
