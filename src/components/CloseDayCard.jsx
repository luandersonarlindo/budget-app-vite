import { useState } from 'react'
import { toast } from 'sonner'
import { CalendarCheck } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { formatCurrency, maskCurrency, parseUserValue } from '../utils/formatters'
import { todayISO } from '../utils/dates'
import { PAYMENT_METHODS, closeDayExpenses, closeDayIncomes, daysSinceLastSale, parseFee, shouldOfferWeek } from '../utils/closeDay'

// RF-14: o total do dia em dois toques. Depois de dias sem anotar, oferece o total da semana
// (sem mostrar lista do que ficou para trás: na simulação 7, a lista de atrasos fazia a pessoa desistir).
function CloseDayCard({ periods, onSave, cardFee = 0, onChangeFee }) {
    const today = todayISO()
    const offerWeek = shouldOfferWeek(periods, today)
    const [open, setOpen] = useState(false)
    const [scope, setScope] = useState('dia')
    const [values, setValues] = useState({})
    const [message, setMessage] = useState(null)
    const [spent, setSpent] = useState('')
    const [feeText, setFeeText] = useState('')
    const [editingFee, setEditingFee] = useState(false)

    function start(nextScope) {
        setScope(nextScope)
        setValues({})
        setSpent('')
        setFeeText(cardFee > 0 ? String(cardFee).replace('.', ',') : '')
        setEditingFee(false)
        setMessage(null)
        setOpen(true)
    }

    function save() {
        const numbers = Object.fromEntries(Object.entries(values).map(([key, text]) => [key, parseUserValue(text) || 0]))
        const incomes = closeDayIncomes(numbers, today, scope)
        const fee = feeText.trim() ? parseFee(feeText) : 0
        if (fee === null) {
            setMessage({ ok: false, text: 'A taxa é um número de 0 a 30, por exemplo 3,5.' })
            return
        }
        const expenses = closeDayExpenses({ cardSales: numbers.cartao, cardFee: fee, spentToday: parseUserValue(spent) || 0 }, today, scope)
        if (incomes.length === 0 && expenses.length === 0) {
            setMessage({ ok: false, text: 'Escreva pelo menos um valor.' })
            return
        }
        if (fee !== cardFee) onChangeFee?.(fee)
        onSave(incomes, expenses)
        const total = incomes.reduce((sum, income) => sum + income.value, 0)
        const out = expenses.reduce((sum, expense) => sum + expense.value, 0)
        toast.success(`${scope === 'semana' ? 'Vendas da semana' : 'Vendas do dia'} anotadas: ${formatCurrency(total)}${out > 0 ? ` e ${formatCurrency(out)} em gastos` : ''}.`)
        setOpen(false)
    }

    // Fechado, é só um lembrete com botão, sem cartão (rodada 4: seis especialistas o viram como o maior bloco da tela).
    // Aberto, vira o formulário.
    // Rodada 4: se já tem venda anotada hoje, o lembrete não aparece (só quando falta anotar o dia).
    if (!open && daysSinceLastSale(periods, today) === 0) return null
    const Shell = open ? Card : 'div'
    const Body = open ? CardContent : 'div'
    return (
        <Shell>
            <Body className="space-y-3">
                <p className="flex items-center gap-2 font-medium">
                    <CalendarCheck className="h-4 w-4" />
                    Anotar as vendas do dia
                </p>
                {!open && (
                    <>
                        {offerWeek && (
                            <p className="text-sm">
                                Faz {daysSinceLastSale(periods, today)} dias que você não anota vendas. Sem problema: lance só o total da semana.
                            </p>
                        )}
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" onClick={() => start('dia')}>Anotar as vendas de hoje</Button>
                            {offerWeek && (
                                <Button variant="outline" onClick={() => start('semana')}>Anotar o total da semana</Button>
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
                        {Number(parseUserValue(values.cartao || '')) > 0 && (
                            <div className="rounded-md border p-3 text-sm">
                                {cardFee > 0 && !editingFee ? (
                                    <p>
                                        Taxa da maquininha: {String(cardFee).replace('.', ',')}% ={' '}
                                        <strong>{formatCurrency(Math.round(parseUserValue(values.cartao) * cardFee) / 100)}</strong>, lançada como gasto.{' '}
                                        <button type="button" className="underline" onClick={() => setEditingFee(true)}>Mudar a taxa</button>
                                    </p>
                                ) : (
                                    <div>
                                        <Label className="mb-1" htmlFor="close-fee">Taxa da maquininha (%), se souber</Label>
                                        <Input id="close-fee" className="w-28" inputMode="decimal" placeholder="Ex.: 3,5" value={feeText} onChange={(e) => setFeeText(e.target.value)} />
                                        <p className="mt-1 text-xs text-muted-foreground">Fica guardada para os próximos dias. A taxa sai do lucro e entra como gasto.</p>
                                    </div>
                                )}
                            </div>
                        )}
                        <div>
                            <Label className="mb-2" htmlFor="close-spent">Gastei {scope === 'semana' ? 'na semana' : 'hoje'} no negócio (R$)</Label>
                            <Input id="close-spent" className="sm:w-48" inputMode="numeric" placeholder="0,00" value={spent} onChange={(e) => setSpent(maskCurrency(e.target.value))} />
                            <p className="mt-1 text-xs text-muted-foreground">Ingrediente, gás, embalagem, passagem. Dinheiro para casa não entra aqui: use "Retirei para casa".</p>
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
                    className={`text-sm font-medium ${message?.ok ? 'text-success' : 'text-destructive'}`}
                >
                    {message?.text}
                </p>
            </Body>
        </Shell>
    )
}

export default CloseDayCard
