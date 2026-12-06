import { useState } from 'react'
import { toast } from 'sonner'
import { Store } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import FieldError from '../ui/field-error'
import { PAYMENT_METHODS } from '../../utils/closeDay'
import { todayISO } from '../../utils/dates'
import { formatCurrency, maskCurrency, parseUserValue } from '../../utils/formatters'
import { readCashierSent, sendSale } from '../../utils/spaces'

// Caixa (RF-48): só lança vendas para o negócio de outra pessoa. Não vê resultado, lucro, fiado nem retirada.
// A venda sai trancada com a chave do negócio: nem o próprio caixa consegue ler o que já está lá.
function CashierCard({ space }) {
    const today = todayISO()
    const [value, setValue] = useState('')
    const [description, setDescription] = useState('')
    const [payment, setPayment] = useState('dinheiro')
    const [error, setError] = useState(null)
    const [busy, setBusy] = useState(false)
    const [sent, setSent] = useState(() => readCashierSent(space.id, today))

    async function send() {
        const amount = parseUserValue(value)
        if (!(amount > 0)) {
            setError('Escreva o valor. Ex.: 12,50')
            return
        }
        setError(null)
        setBusy(true)
        try {
            await sendSale(space, { value: amount, description: description.trim() || 'Venda', payment, date: today })
            setSent(readCashierSent(space.id, today))
            setValue('')
            setDescription('')
            toast.success(`Venda de ${formatCurrency(amount)} mandada para ${space.ownerName}.`)
        } catch (e) {
            setError(e.message)
        } finally {
            setBusy(false)
        }
    }

    const total = sent.reduce((sum, item) => sum + Number(item.value || 0), 0)
    return (
        <Card className="mb-4">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Store className="h-5 w-5" />Caixa do negócio de {space.ownerName}</CardTitle>
                <CardDescription>Você só lança vendas. Elas chegam quando {space.ownerName} abrir o app.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                        <Label htmlFor={`cx-valor-${space.id}`} className="mb-1">Valor (R$)</Label>
                        <Input id={`cx-valor-${space.id}`} inputMode="numeric" value={value} aria-invalid={Boolean(error)} onChange={(e) => setValue(maskCurrency(e.target.value))} />
                    </div>
                    <div>
                        <Label htmlFor={`cx-desc-${space.id}`} className="mb-1">O que vendeu (opcional)</Label>
                        <Input id={`cx-desc-${space.id}`} value={description} maxLength={120} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor={`cx-forma-${space.id}`} className="mb-1">Forma</Label>
                        <Select value={payment} onValueChange={setPayment}>
                            <SelectTrigger id={`cx-forma-${space.id}`}><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {PAYMENT_METHODS.map((method) => <SelectItem key={method.id} value={method.id}>{method.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <FieldError message={error} />
                <Button disabled={busy} onClick={send}>Mandar a venda</Button>
                {sent.length > 0 && (
                    <div className="text-sm">
                        <p className="font-medium">Você mandou hoje: {sent.length} venda{sent.length === 1 ? '' : 's'}, {formatCurrency(total)}</p>
                        <ul className="mt-1 space-y-0.5 text-muted-foreground">
                            {sent.slice(-5).reverse().map((item) => (
                                <li key={item.id}>{item.description} · {formatCurrency(item.value)}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default CashierCard
