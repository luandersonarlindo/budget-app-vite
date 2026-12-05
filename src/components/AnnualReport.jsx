import { useState } from 'react'
import PageHeader from './patterns/PageHeader'
import { ArrowLeft, Download } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatCurrency } from '../utils/formatters'
import { downloadCSV } from '../utils/exportImport'
import { MONTH_NAMES, annualReportRows, availableYears, buildAnnualReport } from '../utils/annualReport'
import { Label } from './ui/label'
import MeiLimit from './MeiLimit'
import { ACTIVITIES, revenueByKind } from '../utils/mei'

// Faturamento do ano por mês, para a declaração anual do MEI (DASN-SIMEI) e para o contador.
function AnnualReport({ periods, onBack, settings = {}, onChangeSettings }) {
    const years = availableYears(periods)
    const [year, setYear] = useState(() => years[0] ?? new Date().getFullYear())
    const report = buildAnnualReport(periods, year)
    const hasData = report.totals.vendido > 0 || report.totals.despesas > 0
    const months = report.months.filter((row) => row.vendido > 0 || row.recebido > 0 || row.despesas > 0)
    const byKind = revenueByKind(periods, year, settings.activity)

    return (
        <div className="space-y-4">
            <PageHeader
                title="Relatório do ano"
                description="O faturamento de cada mês, para a declaração anual do MEI e para o contador."
                className="mb-2"
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os períodos
                    </Button>
                )}
                action={(
                    <>
                        {years.length > 0 && (
                            <Select value={String(year)} onValueChange={(value) => setYear(Number(value))}>
                                <SelectTrigger className="w-28" aria-label="Ano">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {years.map((item) => (
                                        <SelectItem key={item} value={String(item)}>{item}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                        <Button
                            variant="outline"
                            disabled={!hasData}
                            onClick={() => downloadCSV(annualReportRows(report), `faturamento-${year}.csv`)}
                        >
                            <Download className="h-4 w-4" />
                            Baixar para o contador
                        </Button>
                    </>
                )}
            />

            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="tabular-nums">Vendi em {year}: {formatCurrency(report.totals.vendido)}</CardTitle>
                    <CardDescription>
                        Soma das vendas pela data de cada lançamento, em qualquer período. É o "faturamento" que o MEI informa
                        na declaração anual (a DASN-SIMEI). Confira com seu contador.
                        {' '}<strong>Este site não envia nada à Receita Federal:</strong> a declaração é você quem faz, no Portal do Empreendedor.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <MeiLimit revenue={report.totals.vendido} year={year} startMonth={settings.meiOpened} />
                    <div className="flex flex-wrap items-end gap-2 text-sm">
                        <div className="w-full sm:w-auto">
                            <Label className="mb-1" htmlFor="mei-opened">Quando abriu o MEI</Label>
                            <Select
                                value={settings.meiOpened && settings.meiOpened.startsWith(`${year}-`) ? settings.meiOpened : 'antes'}
                                onValueChange={(value) => onChangeSettings?.({ meiOpened: value === 'antes' ? null : value })}
                            >
                                <SelectTrigger id="mei-opened" className="w-full sm:w-56"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="antes">Antes de {year}</SelectItem>
                                    {MONTH_NAMES.map((name, index) => (
                                        <SelectItem key={name} value={`${year}-${String(index + 1).padStart(2, '0')}`}>{name} de {year}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <p className="pb-2 text-xs text-muted-foreground">No ano em que abre, o teto é proporcional aos meses.</p>
                    </div>

                    {/* RF-25: a declaração anual pede o faturamento de comércio e de serviço separados. */}
                    <div className="space-y-2 rounded-md border p-3 text-sm">
                        <Label htmlFor="mei-activity">Seu MEI é de</Label>
                        <Select value={settings.activity || ''} onValueChange={(activity) => onChangeSettings?.({ activity })}>
                            <SelectTrigger id="mei-activity" className="w-full sm:w-80"><SelectValue placeholder="Comércio ou serviço?" /></SelectTrigger>
                            <SelectContent>
                                {ACTIVITIES.map((item) => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        {settings.activity && (
                            <ul className="space-y-1">
                                <li>Comércio ou indústria: <strong>{formatCurrency(byKind.comercio)}</strong></li>
                                <li>Serviço: <strong>{formatCurrency(byKind.servico)}</strong></li>
                                {byKind.semTipo > 0 && (
                                    <li className="text-warning">
                                        Sem tipo marcado: {formatCurrency(byKind.semTipo)}. Abra essas vendas e escolha "comércio" ou "serviço".
                                    </li>
                                )}
                            </ul>
                        )}
                        <p className="text-xs text-muted-foreground">A declaração anual pergunta quanto foi de cada tipo. O tipo também muda o valor do DAS.</p>
                    </div>

                    {report.undated > 0 && (
                        <p className="rounded-md border border-warning/40 bg-warning/10 p-2 text-sm">
                            {report.undated} lançamento{report.undated !== 1 ? 's' : ''} sem data não entra{report.undated !== 1 ? 'm' : ''} neste
                            relatório. Abra o lançamento, coloque a data e salve.
                        </p>
                    )}

                    {!hasData ? (
                        <p className="text-sm text-muted-foreground">Nenhum lançamento com data em {year}.</p>
                    ) : (
                        <>
                        {/* No celular, uma linha por mês com movimento; a tabela de 5 colunas não cabia em 360 px. */}
                        <ul className="divide-y text-sm sm:hidden">
                            {months.map((row) => (
                                <li key={row.month} className="py-2">
                                    <p className="font-medium">{row.name}</p>
                                    <p className="text-muted-foreground tabular-nums">
                                        Vendi {formatCurrency(row.vendido)} · gastei {formatCurrency(row.despesas)} ·{' '}
                                        <span className={row.vendido - row.despesas < 0 ? 'text-destructive' : 'text-foreground'}>sobrou {formatCurrency(row.vendido - row.despesas)}</span>
                                    </p>
                                    {row.recebido < row.vendido && <p className="text-xs text-muted-foreground tabular-nums">Já recebi {formatCurrency(row.recebido)}</p>}
                                </li>
                            ))}
                            <li className="py-2 font-semibold tabular-nums">
                                No ano: vendi {formatCurrency(report.totals.vendido)} · gastei {formatCurrency(report.totals.despesas)} · sobrou {formatCurrency(report.totals.resultado)}
                            </li>
                        </ul>
                        <div className="hidden overflow-x-auto sm:block">
                            <table className="w-full text-sm tabular-nums">
                                <thead>
                                    <tr className="border-b text-left text-muted-foreground">
                                        <th className="py-2 pr-4 font-medium">Mês</th>
                                        <th className="py-2 pr-4 text-right font-medium">Vendido</th>
                                        <th className="py-2 pr-4 text-right font-medium">Já recebido</th>
                                        <th className="py-2 pr-4 text-right font-medium">Gastos</th>
                                        <th className="py-2 text-right font-medium">Sobrou</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {months.map((row) => (
                                        <tr key={row.month} className="border-b last:border-0">
                                            <td className="py-1.5 pr-4">{row.name}</td>
                                            <td className="py-1.5 pr-4 text-right">{formatCurrency(row.vendido)}</td>
                                            <td className="py-1.5 pr-4 text-right">{formatCurrency(row.recebido)}</td>
                                            <td className="py-1.5 pr-4 text-right">{formatCurrency(row.despesas)}</td>
                                            <td className={`py-1.5 text-right ${row.vendido - row.despesas < 0 ? 'text-destructive' : ''}`}>
                                                {formatCurrency(row.vendido - row.despesas)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t font-semibold">
                                        <td className="py-2 pr-4">Total</td>
                                        <td className="py-2 pr-4 text-right">{formatCurrency(report.totals.vendido)}</td>
                                        <td className="py-2 pr-4 text-right">{formatCurrency(report.totals.recebido)}</td>
                                        <td className="py-2 pr-4 text-right">{formatCurrency(report.totals.despesas)}</td>
                                        <td className="py-2 text-right">{formatCurrency(report.totals.resultado)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default AnnualReport
