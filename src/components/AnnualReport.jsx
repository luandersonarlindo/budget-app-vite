import { useState } from 'react'
import PageHeader from './patterns/PageHeader'
import { ArrowLeft, Download } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { formatCurrency } from '../utils/formatters'
import { downloadCSV } from '../utils/exportImport'
import { annualReportRows, availableYears, buildAnnualReport } from '../utils/annualReport'

// Faturamento do ano por mês, para a declaração anual do MEI (DASN-SIMEI) e para o contador.
function AnnualReport({ periods, onBack }) {
    const years = availableYears(periods)
    const [year, setYear] = useState(() => years[0] ?? new Date().getFullYear())
    const report = buildAnnualReport(periods, year)
    const hasData = report.totals.vendido > 0 || report.totals.despesas > 0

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
                    <CardTitle>Faturamento de {year}: {formatCurrency(report.totals.vendido)}</CardTitle>
                    <CardDescription>
                        Soma das vendas pela data de cada lançamento, em qualquer período.
                        É o valor que o MEI informa na declaração anual (DASN-SIMEI). Confira com seu contador.
                        {' '}<strong>Este site não envia nada à Receita Federal:</strong> a declaração é você quem faz, no Portal do Empreendedor.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {report.undated > 0 && (
                        <p className="rounded-md border border-warning/40 bg-warning/10 p-2 text-sm">
                            {report.undated} lançamento{report.undated !== 1 ? 's' : ''} sem data não entra{report.undated !== 1 ? 'm' : ''} neste
                            relatório. Abra o lançamento, coloque a data e salve.
                        </p>
                    )}

                    {!hasData ? (
                        <p className="text-sm text-muted-foreground">Nenhum lançamento com data em {year}.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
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
                                    {report.months.map((row) => (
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
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default AnnualReport
