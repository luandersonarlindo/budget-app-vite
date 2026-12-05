import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import FieldError from '../ui/field-error'
import { formatCurrency, maskCurrency, parseUserValue } from '../../utils/formatters'
import { newId } from '../../utils/id'
import { todayISO } from '../../utils/dates'
import { monthLabel } from '../../utils/months'
import { SOURCE_SUGGESTIONS, giveBack, lentExpense, lentSummary, listLent, normalizeSources, sourcesTotal } from '../../utils/household'

const money = (value) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(Number(value) || 0)

// RF-10: o que entrou no mês, por fonte (salário, bico, Bolsa Família). O total vira o "Entrou" do mês.
// RF-16: o dia em que o dinheiro entra, para o "dá para gastar por dia".
export function IncomeDialog({ open, budget, onClose, onSave }) {
    const start = () => {
        const saved = normalizeSources(budget.sources)
        if (saved.length > 0) return saved.map((source) => ({ ...source, value: money(source.value) }))
        return [{ id: newId(), label: 'Entrada do mês', value: money(budget.value) }]
    }
    const [rows, setRows] = useState(start)
    const [payDay, setPayDay] = useState(budget.payDay ? String(budget.payDay) : 'fim')
    const [prevOpen, setPrevOpen] = useState(open)
    if (prevOpen !== open) {
        setPrevOpen(open)
        if (open) {
            setRows(start())
            setPayDay(budget.payDay ? String(budget.payDay) : 'fim')
        }
    }

    const parsed = rows.map((row) => ({ ...row, value: parseUserValue(row.value) || 0 }))
    const total = sourcesTotal(parsed)
    const set = (id, patch) => setRows((list) => list.map((row) => (row.id === id ? { ...row, ...patch } : row)))
    const used = new Set(rows.map((row) => row.label))

    return (
        <Dialog open={open} onOpenChange={(value) => { if (!value) onClose() }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>O que entrou no mês</DialogTitle>
                    <DialogDescription>Some cada dinheiro que entra: salário, bico, Bolsa Família. O total é o que o mês tem para gastar.</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                    {rows.map((row, index) => (
                        <div key={row.id} className="flex items-end gap-2">
                            <div className="min-w-0 flex-1">
                                <Label htmlFor={`src-label-${index}`} className="mb-1 text-xs">De onde</Label>
                                <Input id={`src-label-${index}`} value={row.label} maxLength={60} onChange={(e) => set(row.id, { label: e.target.value })} />
                            </div>
                            <div className="w-28">
                                <Label htmlFor={`src-value-${index}`} className="mb-1 text-xs">Valor (R$)</Label>
                                <Input id={`src-value-${index}`} inputMode="numeric" value={row.value} onChange={(e) => set(row.id, { value: maskCurrency(e.target.value) })} />
                            </div>
                            <Button variant="ghost" size="icon" aria-label={`Tirar ${row.label || 'esta linha'}`} onClick={() => setRows((list) => list.filter((item) => item.id !== row.id))}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                    <div className="flex flex-wrap gap-2">
                        {SOURCE_SUGGESTIONS.filter((label) => !used.has(label)).slice(0, 4).map((label) => (
                            <Button key={label} size="sm" variant="outline" onClick={() => setRows((list) => [...list, { id: newId(), label, value: '' }])}>
                                <Plus className="h-4 w-4" />{label}
                            </Button>
                        ))}
                        <Button size="sm" variant="outline" onClick={() => setRows((list) => [...list, { id: newId(), label: '', value: '' }])}>
                            <Plus className="h-4 w-4" />Outra
                        </Button>
                    </div>
                    <p className="text-sm font-medium">Total: {formatCurrency(total)}</p>
                    <div>
                        <Label htmlFor="pay-day" className="mb-1">Dia em que o dinheiro entra</Label>
                        <Select value={payDay} onValueChange={setPayDay}>
                            <SelectTrigger id="pay-day" className="w-48"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="fim">No começo do mês</SelectItem>
                                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => <SelectItem key={day} value={String(day)}>Dia {day}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <p className="mt-1 text-xs text-muted-foreground">Serve para dizer quanto dá para gastar por dia até lá.</p>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={onClose}>Cancelar</Button>
                        <Button onClick={() => {
                            const sources = normalizeSources(parsed).map((source) => ({ ...source, id: source.id || newId() }))
                            onSave({ sources, value: total, payDay: payDay === 'fim' ? null : Number(payDay) })
                        }}>Salvar</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

// RF-18: ajudei / emprestei, sem "Cobrar". É um gasto do mês; o que volta diminui o gasto.
export function LentDialog({ open, budget, budgets, onClose, onAdd, onUpdate }) {
    const categories = budget.categories || []
    const fallback = categories.find((category) => category.id === 'lazer') || categories[categories.length - 1]
    const [person, setPerson] = useState('')
    const [value, setValue] = useState('')
    const [loan, setLoan] = useState(false)
    const [categoryId, setCategoryId] = useState(fallback?.id || '')
    const [error, setError] = useState(null)
    const [backFor, setBackFor] = useState(null)
    const [backValue, setBackValue] = useState('')

    const all = listLent(budgets.some((item) => item.id === budget.id) ? budgets : [...budgets, budget])
    const month = budget.month
    const summary = lentSummary(all, month)
    const inMonth = all.filter((item) => item.month === month)
    const others = summary.waiting.filter((item) => item.month !== month)

    const row = (item) => {
        const { lent } = item.expense
        const open_ = lent.kind === 'emprestimo' && lent.back < lent.given
        return (
            <li key={item.expense.id} className="space-y-2 p-3 text-sm">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <p className="break-words">{item.expense.description}</p>
                        <p className="text-xs text-muted-foreground">
                            {item.month !== month ? `${monthLabel(item.month)} · ` : ''}{formatCurrency(lent.given)}
                            {lent.back > 0 ? ` · voltou ${formatCurrency(lent.back)}` : ''}
                            {lent.kind === 'emprestimo' && !open_ ? ' · voltou tudo' : ''}
                        </p>
                    </div>
                    {open_ && backFor !== item.expense.id && (
                        <Button size="sm" variant="outline" onClick={() => { setBackFor(item.expense.id); setBackValue(money(lent.given - lent.back)) }}>Voltou dinheiro</Button>
                    )}
                </div>
                {backFor === item.expense.id && (
                    <div className="flex items-end gap-2">
                        <div className="w-32">
                            <Label htmlFor="back-value" className="mb-1 text-xs">Quanto voltou (R$)</Label>
                            <Input id="back-value" inputMode="numeric" value={backValue} onChange={(e) => setBackValue(maskCurrency(e.target.value))} />
                        </div>
                        <Button size="sm" onClick={() => {
                            const amount = parseUserValue(backValue)
                            if (amount > 0) onUpdate(item.budgetId, item.categoryId, item.expense.id, giveBack(item.expense, amount))
                            setBackFor(null)
                        }}>Salvar</Button>
                        <Button size="sm" variant="ghost" onClick={() => setBackFor(null)}>Cancelar</Button>
                    </div>
                )}
            </li>
        )
    }

    return (
        <Dialog open={open} onOpenChange={(value_) => { if (!value_) onClose() }}>
            <DialogContent className="max-h-[90svh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Ajudei ou emprestei</DialogTitle>
                    <DialogDescription>Para ver quanto deu no mês e quanto voltou. Ninguém recebe mensagem.</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                    <p className="text-sm">
                        Neste mês: <strong>{formatCurrency(summary.given)}</strong> para os outros{summary.back > 0 ? `, voltou ${formatCurrency(summary.back)}` : ''}.
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="lent-person" className="mb-1">Para quem</Label>
                            <Input id="lent-person" value={person} maxLength={60} placeholder="Ex.: minha mãe" onChange={(e) => setPerson(e.target.value)} />
                        </div>
                        <div>
                            <Label htmlFor="lent-value" className="mb-1">Quanto (R$)</Label>
                            <Input id="lent-value" inputMode="numeric" value={value} onChange={(e) => setValue(maskCurrency(e.target.value))} />
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <Checkbox id="lent-loan" checked={loan} onCheckedChange={(checked) => setLoan(checked === true)} />
                        <Label htmlFor="lent-loan">Foi empréstimo (espero que volte)</Label>
                    </div>
                    <div>
                        <Label htmlFor="lent-type" className="mb-1">Entra no tipo</Label>
                        <Select value={categoryId} onValueChange={setCategoryId}>
                            <SelectTrigger id="lent-type"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <FieldError message={error} />
                    <Button onClick={() => {
                        const amount = parseUserValue(value)
                        if (!person.trim() || !(amount > 0)) {
                            setError('Escreva para quem foi e o valor. Ex.: minha mãe, 50,00')
                            return
                        }
                        setError(null)
                        onAdd(categoryId, lentExpense({ person, value: amount, kind: loan ? 'emprestimo' : 'ajuda', date: todayISO() }))
                        setPerson('')
                        setValue('')
                        setLoan(false)
                    }}>Anotar</Button>

                    {inMonth.length > 0 && <ul className="divide-y rounded-lg border" aria-label="Deste mês">{inMonth.map(row)}</ul>}
                    {others.length > 0 && (
                        <>
                            <p className="text-sm font-medium">Empréstimos de outros meses que ainda não voltaram</p>
                            <ul className="divide-y rounded-lg border">{others.map(row)}</ul>
                        </>
                    )}
                    <p className="text-xs text-muted-foreground">
                        Entra como gasto do mês. Quando o dinheiro volta, o gasto diminui no mês em que você emprestou.
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    )
}
