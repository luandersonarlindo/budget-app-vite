import { useState } from 'react'
import { toast } from 'sonner'
import { BellRing, ExternalLink, Landmark } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import StateWord from './patterns/StateWord'
import { formatDate, todayISO } from '../utils/dates'
import { PGMEI_URL, dasGroups, dasRows, dasStart, dasSummary, markPaidAll, startOptions } from '../utils/das'
import { alertsDetailed, refreshAlerts } from '../utils/alerts'
import { dasICS, shareCalendar } from '../utils/calendar'

// RF-64 (decisão D8). Refeito na rodada 9 (2026-12-17): o que falta pagar vem primeiro e o mais antigo se destaca;
// o que já foi pago fica recolhido; a guia do Portal fica no topo; "Paguei hoje" é um toque só.
function DasPanel({ settings, onChange }) {
    const today = todayISO()
    const [paying, setPaying] = useState(null)
    const [paidOn, setPaidOn] = useState(today)
    // Começa no mês atual: com janeiro como padrão, quem só queria acompanhar via dezenas de "atrasados" que não eram.
    const [start, setStart] = useState(today.slice(0, 7))
    const rows = dasRows(settings, today)
    const summary = dasSummary(rows)
    const { toPay, paid, late } = dasGroups(rows)
    const firstToPay = toPay[0]?.month

    const save = (patch) => {
        onChange(patch)
        refreshAlerts()
    }

    const markPaid = (row, date) => {
        save({ dasPaid: { ...settings.dasPaid, [row.month]: date } })
        setPaying(null)
        toast.success(`DAS de ${row.label} marcado como pago.`)
    }

    const markAllLate = () => {
        const before = settings.dasPaid || {}
        save({ dasPaid: markPaidAll(before, late) })
        toast.success(`${late.length} guias marcadas como pagas, cada uma na data do vencimento.`, {
            action: { label: 'Desfazer', onClick: () => save({ dasPaid: before }) }
        })
    }

    if (!dasStart(settings)) {
        return (
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base"><Landmark className="h-4 w-4" />DAS do MEI</CardTitle>
                    <CardDescription>Veja, mês a mês, qual guia do DAS já foi paga e qual vence.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div>
                        <Label className="mb-1" htmlFor="das-start">A partir de qual mês você quer acompanhar?</Label>
                        <Select value={start} onValueChange={setStart}>
                            <SelectTrigger id="das-start" className="w-48"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {startOptions(today).map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <p className="mt-1 text-sm text-muted-foreground">O mês atual é o mais simples. Se escolher um mês antigo, dá para marcar os já pagos de uma vez.</p>
                    </div>
                    <Button onClick={() => save({ dasStart: start })}>Começar</Button>
                    <p className="text-sm text-muted-foreground">O app não calcula valor nem multa: a guia é gerada no Portal do Empreendedor.</p>
                </CardContent>
            </Card>
        )
    }

    const row = (item, { first = false } = {}) => (
        <li key={item.month} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm">
                <span className="font-medium">Referente a {item.label}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-1">
                    {item.state === 'pago' && <><StateWord state="paga" /><span>em {formatDate(item.paidOn)}</span></>}
                    {item.state === 'atrasado' && <><StateWord state="vencida" /><span className="text-destructive">desde {formatDate(item.due)}</span></>}
                    {item.state === 'a-vencer' && <span>Vence em {formatDate(item.due)}</span>}
                </span>
            </div>
            {paying === item.month ? (
                <form
                    className="flex flex-wrap items-end gap-2"
                    onSubmit={(event) => {
                        event.preventDefault()
                        if (paidOn) markPaid(item, paidOn)
                    }}
                >
                    <div>
                        <Label className="mb-1 text-sm" htmlFor={`das-date-${item.month}`}>Paguei em</Label>
                        <Input id={`das-date-${item.month}`} type="date" className="w-40" max={today} value={paidOn} onChange={(e) => setPaidOn(e.target.value)} required />
                    </div>
                    <Button type="submit" size="sm">Salvar</Button>
                    <Button type="button" size="sm" variant="ghost" onClick={() => setPaying(null)}>Cancelar</Button>
                </form>
            ) : item.state === 'pago' ? (
                <Button size="sm" variant="ghost" onClick={() => {
                    const dasPaid = { ...settings.dasPaid }
                    delete dasPaid[item.month]
                    save({ dasPaid })
                }}>
                    Desfazer
                </Button>
            ) : (
                <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant={first ? 'success' : 'outline'} onClick={() => markPaid(item, today)} aria-label={`Paguei hoje: DAS de ${item.label}`}>
                        Paguei hoje
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => { setPaidOn(today); setPaying(item.month) }} aria-label={`Outra data: DAS de ${item.label}`}>
                        Outra data
                    </Button>
                </div>
            )}
        </li>
    )

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base"><Landmark className="h-4 w-4" />DAS do MEI</CardTitle>
                <p className="text-sm text-muted-foreground">DAS é a guia que o MEI paga todo mês.</p>
                <p role="status" className="text-sm">
                    {summary.late > 0 ? (
                        <>
                            <span className="font-bold text-destructive">Falta pagar: {summary.late} {summary.late === 1 ? 'guia vencida' : 'guias vencidas'}.</span>{' '}
                            <span className="text-muted-foreground">A mais antiga é a de {summary.oldestLate.label}, venceu em {formatDate(summary.oldestLate.due)}.</span>
                        </>
                    ) : (
                        <>
                            <span className="font-bold text-success">Tudo em dia.</span>
                            {summary.next && <span className="text-muted-foreground"> Próxima guia: a de {summary.next.label}, vence em {formatDate(summary.next.due)}.</span>}
                        </>
                    )}
                </p>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal">
                    <a href={PGMEI_URL} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4 shrink-0" />
                        Gerar a guia no Portal do Empreendedor
                    </a>
                </Button>

                {late.length >= 2 && (
                    <div className="rounded-md border bg-secondary/40 p-3 text-sm">
                        <p>Já pagou estas guias antes de usar o app?</p>
                        <Button className="mt-2" size="sm" variant="outline" onClick={markAllLate}>
                            Marcar as {late.length} vencidas como pagas
                        </Button>
                    </div>
                )}

                {toPay.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Nenhuma guia para pagar agora.</p>
                ) : (
                    <ul className="divide-y" aria-label="Guias do DAS para pagar">
                        {toPay.map((item) => row(item, { first: item.month === firstToPay }))}
                    </ul>
                )}

                {paid.length > 0 && (
                    <details className="border-t pt-1">
                        <summary className="flex min-h-11 cursor-pointer items-center font-medium text-destaque underline underline-offset-4">
                            Ver as {paid.length} {paid.length === 1 ? 'guia paga' : 'guias pagas'}
                        </summary>
                        <ul className="divide-y" aria-label="Guias do DAS pagas">
                            {paid.map((item) => row(item))}
                        </ul>
                    </details>
                )}

                <div className="flex flex-wrap gap-2 border-t pt-3">
                    <Button variant="outline" className="h-auto min-h-11 whitespace-normal" onClick={async () => {
                        const ics = dasICS(`${window.location.origin}/dashboard`, new Date(), { detailed: alertsDetailed() })
                        if (await shareCalendar(ics, 'lembrete-das.ics')) toast.success('Abra o arquivo na agenda e confirme: todo dia 20 ela vai lembrar, com 1 dia de antecedência.')
                    }}>
                        <BellRing className="h-4 w-4 shrink-0" />
                        Lembrete todo dia 20 na agenda
                    </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                    <p>
                        Acompanhando desde {rows.length ? rows[rows.length - 1].label : ''}. As guias pagas continuam guardadas se você mudar o mês de início.
                    </p>
                    <Button variant="link" size="sm" className="px-0" onClick={() => save({ dasStart: null })}>Mudar o mês de início</Button>
                    <p>O app não calcula valor nem multa: a guia é gerada no Portal do Empreendedor.</p>
                </div>
            </CardContent>
        </Card>
    )
}

export default DasPanel
