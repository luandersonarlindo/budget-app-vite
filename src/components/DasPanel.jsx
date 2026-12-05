import { useState } from 'react'
import { toast } from 'sonner'
import { BellRing, CheckCircle2, ExternalLink, Landmark } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatDate, todayISO } from '../utils/dates'
import { PGMEI_URL, dasRows, dasStart, dasSummary, filterRows, startOptions } from '../utils/das'
import { alertsDetailed, refreshAlerts } from '../utils/alerts'
import { dasICS, shareCalendar } from '../utils/calendar'

const FILTERS = [
    { id: 'todos', label: 'Todos' },
    { id: 'pago', label: 'Pagos' },
    { id: 'a-vencer', label: 'A vencer' },
    { id: 'atrasado', label: 'Atrasados' }
]

const STATE_STYLE = {
    pago: 'text-success',
    'a-vencer': 'text-foreground',
    atrasado: 'text-destructive'
}

function stateText(row) {
    if (row.state === 'pago') return `Pago em ${formatDate(row.paidOn)}`
    if (row.state === 'atrasado') return `Atrasado desde ${formatDate(row.due)}`
    return `Vence em ${formatDate(row.due)}`
}

// RF-64 (decisão D8): o DAS mês a mês, no jeito do "Contas a pagar": pagos, a vencer e atrasados, com filtro.
function DasPanel({ settings, onChange }) {
    const today = todayISO()
    const [filter, setFilter] = useState('todos')
    const [paying, setPaying] = useState(null)
    const [paidOn, setPaidOn] = useState(today)
    const [start, setStart] = useState(`${today.slice(0, 4)}-01`)
    const rows = dasRows(settings, today)
    const summary = dasSummary(rows)
    const shown = filterRows(rows, filter)

    const save = (patch) => {
        onChange(patch)
        refreshAlerts()
    }

    if (!dasStart(settings)) {
        return (
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base"><Landmark className="h-4 w-4" />DAS do MEI</CardTitle>
                    <CardDescription>
                        Veja, mês a mês, qual DAS já foi pago, qual vence e qual está atrasado. O app não calcula valor nem multa:
                        a guia é gerada no Portal do Empreendedor.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-end gap-2">
                    <div>
                        <Label className="mb-1" htmlFor="das-start">Desde qual mês você é MEI (ou quer acompanhar)?</Label>
                        <Select value={start} onValueChange={setStart}>
                            <SelectTrigger id="das-start" className="w-48"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {startOptions(today).map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={() => save({ dasStart: start })}>Começar</Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base"><Landmark className="h-4 w-4" />DAS do MEI</CardTitle>
                <p role="status" className={`text-sm font-medium ${summary.late > 0 ? 'text-destructive' : 'text-success'}`}>
                    {summary.late > 0
                        ? `${summary.late} ${summary.late === 1 ? 'mês atrasado' : 'meses atrasados'} (o mais antigo: ${summary.oldestLate.label}).`
                        : 'Tudo em dia.'}
                    {summary.next && <span className="font-normal text-muted-foreground"> Próximo: {summary.next.label}, vence em {formatDate(summary.next.due)}.</span>}
                </p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Mostrar">
                    {FILTERS.map((item) => {
                        const count = item.id === 'todos' ? rows.length : rows.filter((row) => row.state === item.id).length
                        return (
                            <Button key={item.id} size="sm" variant={filter === item.id ? 'default' : 'outline'} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
                                {item.label} ({count})
                            </Button>
                        )
                    })}
                </div>

                {shown.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Nenhum mês aqui.</p>
                ) : (
                    <ul className="divide-y" aria-label="Meses do DAS">
                        {shown.map((row) => (
                            <li key={row.month} className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center sm:justify-between">
                                <div className="text-sm">
                                    <span className="font-medium">{row.label}</span>
                                    <span className={`block ${STATE_STYLE[row.state]}`}>
                                        {row.state === 'pago' && <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" aria-hidden />}
                                        {stateText(row)}
                                    </span>
                                </div>
                                {paying === row.month ? (
                                    <form
                                        className="flex flex-wrap items-end gap-2"
                                        onSubmit={(event) => {
                                            event.preventDefault()
                                            if (!paidOn) return
                                            save({ dasPaid: { ...settings.dasPaid, [row.month]: paidOn } })
                                            setPaying(null)
                                            toast.success(`DAS de ${row.label} marcado como pago.`)
                                        }}
                                    >
                                        <div>
                                            <Label className="mb-1 text-xs" htmlFor={`das-date-${row.month}`}>Pago em</Label>
                                            <Input id={`das-date-${row.month}`} type="date" className="w-40" max={today} value={paidOn} onChange={(e) => setPaidOn(e.target.value)} required />
                                        </div>
                                        <Button type="submit" size="sm">Salvar</Button>
                                        <Button type="button" size="sm" variant="ghost" onClick={() => setPaying(null)}>Cancelar</Button>
                                    </form>
                                ) : row.state === 'pago' ? (
                                    <Button size="sm" variant="ghost" onClick={() => {
                                        const dasPaid = { ...settings.dasPaid }
                                        delete dasPaid[row.month]
                                        save({ dasPaid })
                                    }}>
                                        Desfazer
                                    </Button>
                                ) : (
                                    <Button size="sm" variant={row.state === 'atrasado' ? 'default' : 'outline'} onClick={() => { setPaidOn(today); setPaying(row.month) }}>
                                        Já paguei
                                    </Button>
                                )}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="flex flex-wrap gap-2 border-t pt-3">
                    <Button asChild variant="outline" className="h-auto min-h-9 whitespace-normal">
                        <a href={PGMEI_URL} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-4 w-4 shrink-0" />
                            Gerar a guia no Portal do Empreendedor
                        </a>
                    </Button>
                    <Button variant="outline" className="h-auto min-h-9 whitespace-normal" onClick={async () => {
                        const ics = dasICS(`${window.location.origin}/dashboard`, new Date(), { detailed: alertsDetailed() })
                        if (await shareCalendar(ics, 'lembrete-das.ics')) toast.success('Abra o arquivo na agenda e confirme: todo dia 20 ela vai lembrar, com 1 dia de antecedência.')
                    }}>
                        <BellRing className="h-4 w-4 shrink-0" />
                        Lembrete todo dia 20 na agenda
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Acompanhando desde {rows.length ? rows[rows.length - 1].label : ''}.{' '}
                    <button type="button" className="underline" onClick={() => save({ dasStart: null })}>Mudar o mês de início</button>
                    {' '}(os meses marcados como pagos continuam guardados).
                </p>
            </CardContent>
        </Card>
    )
}

export default DasPanel
