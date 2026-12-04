import { useState } from 'react'
import { Plus, Zap } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatCurrency } from '../utils/formatters'
import { parseQuickEntry } from '../utils/quickEntry'
import MicButton from './MicButton'

// Lançamento rápido numa linha: "mercado 52,30" + Enter, ou falando no microfone.
// options: [{ value, label }] para escolher categoria (Orçamentos) ou Venda/Gasto (Negócio).
// parse: troca o interpretador (o Negócio usa a frase longa, RF-12). Se ele devolver `kind`,
// esse valor vence a opção escolhida; `describe` monta o texto de confirmação.
// guess: palpite da opção pela palavra ("pão" → Mercado), usado enquanto a pessoa não escolhe na lista (RF-09).
function QuickAdd({ options, defaultOption, placeholder = 'Ex.: mercado 52,30', onAdd, parse = parseQuickEntry, describe, guess }) {
    const [text, setText] = useState('')
    const [option, setOption] = useState(defaultOption ?? options?.[0]?.value ?? '')
    const [feedback, setFeedback] = useState(null)
    const [chosenByHand, setChosenByHand] = useState(false)

    function submit(value = text) {
        const entry = parse(value)
        if (!entry.value || !entry.description) {
            setFeedback({ ok: false, text: `Escreva o que foi e o valor, por exemplo: ${placeholder.replace(/^Ex\.:\s*/, '')}` })
            return
        }
        const chosen = entry.kind || (!chosenByHand && guess?.(entry)) || option
        onAdd({ ...entry, option: chosen })
        const detail = describe ? describe({ ...entry, option: chosen }) : ''
        // Diz onde caiu (simulação 3 da série 2); para trocar, é só escolher na lista ao lado e lançar de novo, ou "Mover para".
        const where = guess && options?.length > 1 ? ` · em ${options.find((item) => item.value === chosen)?.label}` : ''
        setFeedback({ ok: true, text: `✓ Anotado: ${entry.description} · ${formatCurrency(entry.value)}${detail ? ` · ${detail}` : ''}${where}` })
        setText('')
    }

    return (
        <Card className="mb-6">
            <CardContent className="space-y-2 pt-6">
                <p className="flex items-center gap-2 text-sm font-medium">
                    <Zap className="h-4 w-4" />
                    Lançamento rápido
                </p>
                <form
                    className="flex flex-col gap-2 sm:flex-row"
                    onSubmit={(event) => {
                        event.preventDefault()
                        submit()
                    }}
                >
                    <Input
                        value={text}
                        placeholder={placeholder}
                        aria-label="Lançamento rápido"
                        onChange={(event) => setText(event.target.value)}
                    />
                    {options?.length > 1 && (
                        <Select value={option} onValueChange={(value) => { setOption(value); setChosenByHand(true) }}>
                            <SelectTrigger className="sm:w-48" aria-label="Onde lançar">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {options.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                    <div className="flex gap-2">
                        <MicButton
                            label="Falar o lançamento"
                            onText={(spoken) => {
                                setText(spoken)
                                setFeedback({ ok: true, text: `Ouvi: "${spoken}". Confira e toque em Lançar.` })
                            }}
                            onError={(message) => setFeedback({ ok: false, text: message })}
                        />
                        <Button type="submit" className="flex-1 sm:flex-none">
                            <Plus className="h-4 w-4" />
                            Lançar
                        </Button>
                    </div>
                </form>
                {/* Sempre na página, para o leitor de tela anunciar cada lançamento (RF-02). */}
                <p
                    role="status"
                    aria-live="polite"
                    className={`text-base font-medium ${feedback?.ok ? 'text-success' : 'text-destructive'}`}
                >
                    {feedback?.text}
                </p>
            </CardContent>
        </Card>
    )
}

export default QuickAdd
