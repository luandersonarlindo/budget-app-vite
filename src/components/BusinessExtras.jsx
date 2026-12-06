import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { formatCurrency } from '../utils/formatters'
import { todayISO } from '../utils/dates'
import { cardSchedule, commissionExpense, staffReport, weeklyResult } from '../utils/businessExtras'

// RF-24: comissão por profissional. A gorjeta é da pessoa e fica fora das vendas e do lucro.
export function StaffPanel({ period, commissions = {}, onChangeCommissions, onAddExpense }) {
    const report = staffReport(period, commissions)
    const [draft, setDraft] = useState({})
    if (report.rows.length === 0) return null
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quem atendeu</CardTitle>
                <CardDescription>Comissão de cada profissional. A gorjeta é inteira da pessoa: não entra nas vendas nem no lucro.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <ul className="divide-y rounded-md border">
                    {report.rows.map((row) => (
                        <li key={row.name} className="space-y-2 p-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span className="font-medium">{row.name}</span>
                                <span className="tabular-nums">{row.count} atendimento{row.count === 1 ? '' : 's'} · {formatCurrency(row.sold)}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <label htmlFor={`pct-${row.name}`} className="text-muted-foreground">Comissão</label>
                                <Input
                                    id={`pct-${row.name}`}
                                    className="w-20"
                                    inputMode="decimal"
                                    value={draft[row.name] ?? (row.pct ? String(row.pct).replace('.', ',') : '')}
                                    placeholder="0"
                                    onChange={(e) => setDraft((d) => ({ ...d, [row.name]: e.target.value.replace(/[^\d,.]/g, '').slice(0, 5) }))}
                                    onBlur={() => {
                                        if (draft[row.name] === undefined) return
                                        const pct = Math.min(100, Number(String(draft[row.name]).replace(',', '.')) || 0)
                                        onChangeCommissions({ ...commissions, [row.name]: pct })
                                        setDraft((d) => { const next = { ...d }; delete next[row.name]; return next })
                                    }}
                                />
                                <span className="text-muted-foreground">%</span>
                                <span className="ml-auto tabular-nums">= {formatCurrency(row.commission)}{row.tips > 0 ? ` + gorjeta ${formatCurrency(row.tips)}` : ''}</span>
                            </div>
                        </li>
                    ))}
                </ul>
                <p>Comissões do período: <strong>{formatCurrency(report.commission)}</strong>{report.tips > 0 ? ` · gorjetas: ${formatCurrency(report.tips)} (são de quem atendeu)` : ''}</p>
                {report.missing > 0 && (
                    <Button size="sm" onClick={() => {
                        onAddExpense(commissionExpense(report, period.name, todayISO()))
                        toast.success(`Comissão de ${formatCurrency(report.missing)} anotada como gasto.`)
                    }}>Anotar {formatCurrency(report.missing)} de comissão como gasto</Button>
                )}
                {report.commission > 0 && report.missing === 0 && <p className="text-muted-foreground">A comissão já está nos gastos do período.</p>}
            </CardContent>
        </Card>
    )
}

// RF-27: resultado semana a semana (segunda a domingo).
export function WeeklyPanel({ period }) {
    const weeks = weeklyResult(period)
    if (weeks.length < 2) return null
    return (
        <Card>
            <CardHeader>
                <CardTitle>Semana a semana</CardTitle>
                <CardDescription>Vendas menos gastos de cada semana, de segunda a domingo. A retirada para casa não entra.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="divide-y rounded-md border text-sm">
                    {weeks.map((week) => (
                        <li key={week.key} className="flex flex-wrap items-baseline justify-between gap-2 p-3">
                            <span className="font-medium">{week.label}</span>
                            <span className="tabular-nums text-muted-foreground">vendeu {formatCurrency(week.income)} · gastou {formatCurrency(week.expense)}</span>
                            <span className={`w-full text-right font-semibold tabular-nums sm:w-auto ${week.result < 0 ? 'text-destructive' : 'text-success'}`}>{formatCurrency(week.result)}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

// RF-26: venda parcelada no cartão: quanto cai em cada mês, daqui para a frente.
export function CardSchedulePanel({ periods }) {
    const schedule = cardSchedule(periods, todayISO())
    if (schedule.months.length === 0) return null
    return (
        <Card>
            <CardHeader>
                <CardTitle>Cartão parcelado: quanto ainda vai cair</CardTitle>
                <CardDescription>Cada parcela cai uns 30 dias depois da anterior. Valores antes da taxa da maquininha.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
                <ul className="divide-y rounded-md border">
                    {schedule.months.map((row) => (
                        <li key={row.month} className="flex justify-between gap-2 p-3">
                            <span>{row.label} <span className="text-muted-foreground">({row.count} parcela{row.count === 1 ? '' : 's'})</span></span>
                            <span className="font-medium tabular-nums">{formatCurrency(row.value)}</span>
                        </li>
                    ))}
                </ul>
                <p>Ao todo, ainda vai cair <strong>{formatCurrency(schedule.total)}</strong>.</p>
            </CardContent>
        </Card>
    )
}
