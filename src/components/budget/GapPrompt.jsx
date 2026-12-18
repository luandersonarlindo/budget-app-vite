import { useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { formatDate } from '../../utils/dates'
import { parseUserValue } from '../../utils/formatters'
import { gapExpense } from '../../utils/habit'

// RF-56: "Quanto você gastou nesses dias?" Um total só, sem repor gasto por gasto.
// Na S2-5, "do jeito que tá, eu vejo a lista vazia e desisto" (P06); "um total eu consigo chutar" (P02).
function GapPrompt({ gap, categories, onFill, onSkip }) {
    const [value, setValue] = useState('')
    const [categoryId, setCategoryId] = useState(() => (categories.find((c) => c.id === 'mercado') || categories[0])?.id || '')
    const [error, setError] = useState(null)
    // Crítica de 2026-12-18: fechado, é uma linha só; os campos aparecem quando a pessoa toca em "Anotar o total".
    const [open, setOpen] = useState(false)

    const submit = (event) => {
        event.preventDefault()
        const number = parseUserValue(value)
        if (!(number > 0)) return setError('Escreva um valor, mesmo que seja um chute.')
        onFill(categoryId, gapExpense(gap, number))
    }

    // Rodada 1 de UX/UI: sem fundo tingido (filete único), frase curta e um só botão "cheio" na tela
    // (o "Anotar" do anotar rápido). "Agora não" tem a mesma altura de toque de "Anotar o total".
    return (
        <form onSubmit={submit} aria-label="Dias sem anotar" className="mb-6 space-y-3 rounded-lg border p-4">
            <div className="flex items-start gap-2">
                <CalendarClock className="mt-1 h-4 w-4 shrink-0 text-destaque" aria-hidden />
                <div>
                    <p className="font-medium">Quanto gastou de {formatDate(gap.start).slice(0, 5)} a {formatDate(gap.end).slice(0, 5)}?</p>
                    <p className="text-sm text-muted-foreground text-pretty">Sem anotação nesses dias. Pode ser um total aproximado.</p>
                </div>
            </div>
            {open ? (
                <>
                    <div className="flex flex-wrap items-end gap-2">
                        <div className="w-36">
                            <Label className="mb-1 text-sm" htmlFor="gap-value">Total (R$)</Label>
                            <Input id="gap-value" autoFocus inputMode="decimal" placeholder="0,00" value={value} onChange={(e) => { setValue(e.target.value); setError(null) }} />
                        </div>
                        {categories.length > 1 && (
                            <div>
                                <Label className="mb-1 text-sm" htmlFor="gap-category">Tipo</Label>
                                <Select value={categoryId} onValueChange={setCategoryId}>
                                    <SelectTrigger id="gap-category" className="min-h-11 w-44"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button type="submit" variant="outline" className="font-semibold">Anotar o total</Button>
                        <Button type="button" variant="ghost" className="text-foreground" onClick={onSkip}>Agora não</Button>
                    </div>
                </>
            ) : (
                <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" className="font-semibold" onClick={() => setOpen(true)}>Anotar o total</Button>
                    <Button type="button" variant="ghost" className="text-foreground" onClick={onSkip}>Agora não</Button>
                </div>
            )}
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        </form>
    )
}

export default GapPrompt
