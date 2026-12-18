import { useEffect, useRef, useState } from 'react'
import { Check, CircleAlert, PenLine, Plus, Undo2 } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatCurrency } from '../utils/formatters'
import { parseQuickEntry } from '../utils/quickEntry'
import MicButton from './MicButton'

// Anotar numa linha (antes "Lançamento rápido"; o verbo do produto é Anotar, crítica de 2026-12-05): "mercado 52,30" + Enter, ou falando no microfone.
// options: [{ value, label }] para escolher categoria (Orçamentos) ou Venda/Gasto (Negócio).
// parse: troca o interpretador (o Negócio usa a frase longa, RF-12). Se ele devolver `kind`,
// esse valor vence a opção escolhida; `describe` monta o texto de confirmação.
// guess: palpite da opção pela palavra ("pão" → Mercado), usado enquanto a pessoa não escolhe na lista (RF-09).
//   A lista mostra o palpite enquanto a pessoa digita: o que a tela mostra é onde vai cair (crítica de 2026-12-05).
// onAdd pode devolver uma função de desfazer; aí a confirmação ganha o botão "Desfazer".
function QuickAdd({ title = 'Anotar um gasto', options, defaultOption, placeholder = 'Ex.: mercado 52,30', onAdd, parse = parseQuickEntry, describe, guess, signature }) {
    const [text, setText] = useState('')
    // O último tipo usado fica escolhido também na próxima visita (crítica de 2026-12-18), se ele ainda existir na lista.
    const memoryKey = `quickAddLast:${title}`
    const [option, setOption] = useState(() => {
        try {
            const saved = localStorage.getItem(memoryKey)
            if (guess && saved && options?.some((item) => item.value === saved)) return saved
        } catch {
            // sem armazenamento
        }
        return defaultOption ?? options?.[0]?.value ?? ''
    })
    const [feedback, setFeedback] = useState(null)
    const statusRef = useRef(null)
    const inputRef = useRef(null)
    // No celular, o "✓ Anotado" (ou o erro) ficava abaixo do botão, fora da tela: rola só o necessário até ele.
    useEffect(() => {
        if (!feedback?.text) return
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        statusRef.current?.scrollIntoView?.({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
    }, [feedback])
    const [chosenByHand, setChosenByHand] = useState(false)
    const [undo, setUndo] = useState(null)
    // Crítica de 2026-12-18: se a lista mudou por outro caminho (apagar um gasto, por exemplo), o "Anotado … Desfazer" ficaria
    // velho na tela. `signature` muda quando a lista muda; mudança causada por este próprio campo não limpa nada.
    const [ownChange, setOwnChange] = useState(false)
    const [seenSignature, setSeenSignature] = useState(signature)
    if (signature !== seenSignature) {
        setSeenSignature(signature)
        if (ownChange) setOwnChange(false)
        else {
            setFeedback((current) => (current?.ok ? null : current))
            setUndo(null)
        }
    }

    // Onde o lançamento vai cair agora: o tipo dito na frase, o palpite pela palavra ou a escolha da lista.
    function target(entry) {
        return entry.kind || (!chosenByHand && entry.description && guess?.(entry)) || option
    }
    const shown = text.trim() ? target(parse(text)) : option
    // Prévia (crítica de 2026-12-18): antes de tocar em "Anotar", a tela diz o que entendeu e onde vai cair.
    const typed = text.trim() ? parse(text) : null
    const understood = typed && typed.value && typed.description ? typed : null
    const previewWhere = understood && options?.length > 1 ? options.find((item) => item.value === shown)?.label : ''
    const previewDetail = understood && describe ? describe({ ...understood, option: shown }) : ''

    function submit(value = text) {
        const entry = parse(value)
        if (!entry.value || !entry.description) {
            // Rodada 2 de UX/UI: diz o que faltou, curto, junto do campo (antes: a frase inteira, embaixo do botão).
            const example = placeholder.replace(/^Ex\.:\s*/, '')
            const missing = !entry.value && !entry.description ? `Escreva o que foi e o valor. Ex.: ${example}` : !entry.value ? 'Falta o valor. Ex.: 52,30' : 'Falta dizer o que foi. Ex.: mercado'
            setFeedback({ ok: false, text: missing })
            return
        }
        const chosen = target(entry)
        setOwnChange(true)
        const undoAdd = onAdd({ ...entry, option: chosen })
        const detail = describe ? describe({ ...entry, option: chosen }) : ''
        // Diz onde caiu (simulação 3 da série 2); para trocar, é só escolher na lista ao lado e anotar de novo, ou "Mover para".
        // Duas linhas: o que foi anotado e, embaixo, onde caiu (a 150% a frase de uma linha só quebrava no meio do nome do tipo).
        const chosenLabel = options?.find((item) => item.value === chosen)?.label
        setFeedback({
            ok: true,
            text: `Anotado: ${entry.description} · ${formatCurrency(entry.value)}`,
            where: [guess && options?.length > 1 ? `em ${chosenLabel}` : '', detail].filter(Boolean).join(' · ')
        })
        setUndo(typeof undoAdd === 'function' ? () => () => {
            setOwnChange(true)
            undoAdd()
            setUndo(null)
            setFeedback({ ok: true, text: `Desfeito: ${entry.description} · ${formatCurrency(entry.value)} não ficou anotado.` })
        } : null)
        setText('')
        setChosenByHand(false)
        // Para o gasto seguinte: o foco volta ao campo.
        inputRef.current?.focus()
        // O último tipo usado fica escolhido (rodada 2 da série de UX/UI): não volta para o primeiro da lista.
        if (options?.some((item) => item.value === chosen)) {
            setOption(chosen)
            try {
                // Só na casa (onde há tipos de gasto): no negócio o padrão não pode virar "Retirei para casa" sem querer.
                if (guess) localStorage.setItem(memoryKey, chosen)
            } catch {
                // sem armazenamento: vale só nesta visita
            }
        }
    }

    return (
        <Card className="mb-4 py-3 shadow-raise md:mb-6 md:py-6">
            <CardContent className="space-y-2">
                <p className="sr-only items-center gap-2 text-sm font-medium md:not-sr-only md:flex">
                    <PenLine className="h-4 w-4" aria-hidden />
                    {title}
                </p>
                <form
                    className="flex flex-col gap-2 sm:flex-row"
                    onSubmit={(event) => {
                        event.preventDefault()
                        submit()
                    }}
                >
                    <Input
                        ref={inputRef}
                        enterKeyHint="done"
                        value={text}
                        placeholder={placeholder}
                        aria-label={title}
                        aria-invalid={feedback && !feedback.ok ? true : undefined}
                        aria-describedby={feedback && !feedback.ok ? 'quick-add-error' : undefined}
                        onChange={(event) => { setText(event.target.value); if (feedback && !feedback.ok) setFeedback(null) }}
                    />
                    {feedback && !feedback.ok && (
                        <p id="quick-add-error" role="alert" className="flex items-start gap-1.5 text-sm font-medium text-destructive">
                            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                            <span>{feedback.text}</span>
                        </p>
                    )}
                    {options?.length > 1 && (
                        <Select value={shown} onValueChange={(value) => { setOption(value); setChosenByHand(true) }}>
                            <SelectTrigger className={`w-full sm:w-48 ${text.trim() && !chosenByHand && shown !== option ? 'border-destaque-borda bg-destaque-suave' : ''}`} aria-label="Onde anotar">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {options.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                    <div className="flex flex-wrap gap-2">
                        <MicButton
                            label="Falar"
                            showLabel
                            onText={(spoken) => {
                                setText(spoken)
                                setFeedback({ ok: true, text: `Ouvi: "${spoken}". Confira e toque em Anotar.` })
                            }}
                            onError={(message) => setFeedback({ ok: false, text: message })}
                        />
                        <Button type="submit" className="min-h-12 min-w-[7rem] flex-1 text-lg sm:flex-none">
                            <Plus className="h-4 w-4" />
                            Anotar
                        </Button>
                    </div>
                </form>
                {understood && (
                    <p data-testid="quick-add-preview" className="text-sm text-muted-foreground text-pretty">
                        Vou anotar: <strong className="font-semibold text-foreground">{understood.description} · {formatCurrency(understood.value)}</strong>
                        {previewWhere ? ` em ${previewWhere}` : ''}{previewDetail ? ` (${previewDetail})` : ''}.
                    </p>
                )}
                {/* Sempre na página, para o leitor de tela anunciar cada lançamento (RF-02). */}
                <div ref={statusRef} className="flex scroll-mb-4 flex-wrap items-center gap-x-3 gap-y-1">
                    <p role="status" aria-live="polite" className="min-w-0 text-base font-medium text-success">
                        {feedback?.ok && (
                            <>
                                <Check className="mr-1.5 inline h-4 w-4 align-[-0.15em]" aria-hidden />
                                {feedback.text}
                                {feedback.where && <span className="block pl-[1.375rem] text-sm font-normal text-muted-foreground">{feedback.where}</span>}
                            </>
                        )}
                    </p>
                    {undo && feedback?.ok && (
                        <Button type="button" variant="outline" size="sm" onClick={undo}>
                            <Undo2 className="h-4 w-4" aria-hidden />
                            Desfazer
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default QuickAdd
