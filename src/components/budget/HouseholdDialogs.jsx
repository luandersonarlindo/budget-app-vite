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
import { SOURCE_SUGGESTIONS, normalizeSources, sourcesTotal } from '../../utils/household'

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
