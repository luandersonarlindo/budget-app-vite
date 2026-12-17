import { useState } from 'react'
import { Check, HandCoins, MessageCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { maskCurrency, parseUserValue } from '../utils/formatters'
import { whatsappChargeLink } from '../utils/receivables'

// Botões "Cobrar" (abre o WhatsApp com a mensagem pronta), "Recebi uma parte" (RF-61) e "Recebi tudo".
// Na lista de vendas do período vai sem "Recebi uma parte" (sem onReceivePart): ela fica em "Quem me deve",
// para a linha da venda não ter quatro botões.
function ReceivableActions({ income, onMarkReceived, onReceivePart }) {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState('')
    const [error, setError] = useState(null)

    if (open) {
        return (
            <form
                className="flex flex-wrap items-end gap-2"
                onSubmit={(event) => {
                    event.preventDefault()
                    const number = parseUserValue(value)
                    if (!(number > 0)) return setError('Escreva quanto recebeu.')
                    onReceivePart(income, number)
                    setOpen(false)
                    setValue('')
                }}
            >
                <div>
                    <Label className="mb-1 text-xs" htmlFor={`part-${income.id}`}>Quanto recebeu (R$)</Label>
                    <Input id={`part-${income.id}`} className="w-32" inputMode="numeric" placeholder="0,00" autoFocus value={value} onChange={(e) => { setValue(maskCurrency(e.target.value)); setError(null) }} />
                </div>
                <Button type="submit" size="sm">Salvar</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
                {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
            </form>
        )
    }

    return (
        <div className="flex flex-wrap gap-2">
            {/* O gesto mais comum vem primeiro e com a tinta de "Recebi tudo" da lista de vendas (rodada 4, 5 especialistas). */}
            <Button size="sm" variant="outline" className="border-success/50 bg-success/10 text-success hover:bg-success/15 hover:text-success" onClick={() => onMarkReceived(income)} aria-label={`Recebi tudo: ${income.description}`}>
                <Check className="h-4 w-4" />
                Recebi tudo
            </Button>
            {onReceivePart && (
                <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
                    <HandCoins className="h-4 w-4" />
                    Recebi uma parte
                </Button>
            )}
            <Button size="sm" variant="outline" asChild>
                <a href={whatsappChargeLink(income)} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Cobrar
                </a>
            </Button>
        </div>
    )
}

export default ReceivableActions
