import { useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { formatDate } from '../../utils/dates'
import { parseUserValue } from '../../utils/formatters'
import { gapExpense, gapLabel } from '../../utils/habit'

// RF-56: "Quanto você gastou nesses dias?" Um total só, sem repor gasto por gasto.
// Na S2-5, "do jeito que tá, eu vejo a lista vazia e desisto" (P06); "um total eu consigo chutar" (P02).
function GapPrompt({ gap, categories, onFill, onSkip }) {
    const [value, setValue] = useState('')
    const [categoryId, setCategoryId] = useState(() => (categories.find((c) => c.id === 'mercado') || categories[0])?.id || '')
    const [error, setError] = useState(null)

    const submit = (event) => {
        event.preventDefault()
        const number = parseUserValue(value)
        if (!(number > 0)) return setError('Escreva um valor, mesmo que seja um chute.')
        onFill(categoryId, gapExpense(gap, number))
    }

    return (
        <form onSubmit={submit} aria-label="Dias sem anotar" className="mb-6 space-y-3 rounded-lg border border-primary/40 bg-primary/5 p-4">
            <div className="flex items-start gap-2">
                <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <div>
                    <p className="font-medium">Quanto você gastou nesses dias?</p>
                    <p className="text-sm text-muted-foreground">
                        De {formatDate(gap.start).slice(0, 5)} a {formatDate(gap.end).slice(0, 5)} não teve anotação. Não precisa lembrar de
                        tudo: um total, mesmo chutado, já deixa a sobra do mês mais perto da real.
                    </p>
                </div>
            </div>
            <div className="flex flex-wrap items-end gap-2">
                <div className="w-36">
                    <Label className="mb-1 text-xs" htmlFor="gap-value">Total (R$)</Label>
                    <Input id="gap-value" inputMode="decimal" placeholder="0,00" value={value} onChange={(e) => { setValue(e.target.value); setError(null) }} />
                </div>
                {categories.length > 1 && (
                    <div>
                        <Label className="mb-1 text-xs" htmlFor="gap-category">Tipo</Label>
                        <Select value={categoryId} onValueChange={setCategoryId}>
                            <SelectTrigger id="gap-category" className="w-44"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                )}
                <Button type="submit">Anotar o total</Button>
                <Button type="button" variant="ghost" onClick={onSkip}>Pular</Button>
            </div>
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
            <p className="text-xs text-muted-foreground">Vai entrar como "{gapLabel(gap)}".</p>
        </form>
    )
}

export default GapPrompt
