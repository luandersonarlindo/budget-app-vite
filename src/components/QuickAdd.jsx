import { useRef, useState } from 'react'
import { Mic, Plus, Zap } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatCurrency } from '../utils/formatters'
import { getSpeechRecognition, parseQuickEntry } from '../utils/quickEntry'

// Lançamento rápido numa linha: "mercado 52,30" + Enter, ou falando no microfone.
// options: [{ value, label }] para escolher categoria (Orçamentos) ou Venda/Gasto (Negócio).
function QuickAdd({ options, defaultOption, placeholder = 'Ex.: mercado 52,30', onAdd }) {
    const [text, setText] = useState('')
    const [option, setOption] = useState(defaultOption ?? options?.[0]?.value ?? '')
    const [feedback, setFeedback] = useState(null)
    const [listening, setListening] = useState(false)
    const recognitionRef = useRef(null)
    const SpeechRecognition = getSpeechRecognition()

    function submit(value = text) {
        const entry = parseQuickEntry(value)
        if (!entry.value || !entry.description) {
            setFeedback({ ok: false, text: 'Escreva o que foi e o valor, por exemplo: mercado 52,30' })
            return
        }
        onAdd({ ...entry, option })
        setFeedback({ ok: true, text: `✓ Anotado: ${entry.description} · ${formatCurrency(entry.value)}` })
        setText('')
    }

    function listen() {
        if (!SpeechRecognition) return
        if (listening) {
            recognitionRef.current?.stop()
            return
        }
        const recognition = new SpeechRecognition()
        recognition.lang = 'pt-BR'
        recognition.interimResults = false
        recognition.onresult = (event) => {
            const spoken = event.results[0][0].transcript
            setText(spoken)
            setFeedback({ ok: true, text: `Ouvi: "${spoken}". Confira e toque em Lançar.` })
        }
        recognition.onerror = () => setFeedback({ ok: false, text: 'Não consegui ouvir. Tente de novo ou digite.' })
        recognition.onend = () => setListening(false)
        recognitionRef.current = recognition
        setListening(true)
        setFeedback(null)
        recognition.start()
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
                        <Select value={option} onValueChange={setOption}>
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
                        {SpeechRecognition && (
                            <Button
                                type="button"
                                variant={listening ? 'destructive' : 'outline'}
                                size="icon"
                                title={listening ? 'Parar' : 'Falar'}
                                aria-label={listening ? 'Parar de ouvir' : 'Falar o lançamento'}
                                onClick={listen}
                            >
                                <Mic className="h-4 w-4" />
                            </Button>
                        )}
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
                    className={`text-base font-medium ${feedback?.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}
                >
                    {feedback?.text}
                </p>
            </CardContent>
        </Card>
    )
}

export default QuickAdd
