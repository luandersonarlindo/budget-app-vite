import { useEffect, useState } from 'react'
import { ArrowLeft, FileDown } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import HistoryPanel from './HistoryPanel'
import { formatCurrency } from '../../utils/formatters'
import { periodTotals } from '../../utils/businessMath'
import { exportCSVBusiness } from '../../utils/exportImport'
import { readBusinessDoc } from '../../utils/spaces'

// RF-50: o contador vê o negócio de outra pessoa só para ler. Nada daqui vai para o negócio dele.
export function AccountantCard({ space, onOpen }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Contas do negócio de {space.ownerName}</CardTitle>
                <CardDescription>Você só lê: vendas, gastos, lucro e o histórico. Não muda nada.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={onOpen}>Abrir as contas de {space.ownerName}</Button>
            </CardContent>
        </Card>
    )
}

function AccountantView({ userId, space, onBack }) {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        let alive = true
        readBusinessDoc(userId, space).then((doc) => { if (alive) setData(doc) }).catch((e) => { if (alive) setError(e.message) })
        return () => { alive = false }
    }, [userId, space])

    const periods = data?.businessPeriods || []
    return (
        <div className="space-y-4">
            <Button variant="ghost" className="print-hide px-0" onClick={onBack}><ArrowLeft className="h-4 w-4" />Voltar</Button>
            <div className="print-hide">
                <h1 className="text-2xl font-semibold">Negócio de {space.ownerName}</h1>
                <p className="text-muted-foreground">Só para ler. O que {space.ownerName} mudar aparece aqui quando você abrir de novo.</p>
            </div>
            {error && <p className="text-destructive">{error}</p>}
            {!data && !error && <p className="text-muted-foreground">Carregando…</p>}
            {data && (
                <Card className="print-hide">
                    <CardHeader>
                        <CardTitle>Períodos</CardTitle>
                        <CardDescription>Vendas menos gastos. A retirada para casa não é gasto.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        {periods.length === 0 && <p className="text-muted-foreground">Nenhum período ainda.</p>}
                        {periods.length > 0 && (
                            <ul className="divide-y rounded-md border">
                                {periods.map((period) => {
                                    const totals = periodTotals(period)
                                    return (
                                        <li key={period.id} className="space-y-1 p-3">
                                            <p className="font-medium">{period.name}</p>
                                            <p className="tabular-nums text-muted-foreground">
                                                vendas {formatCurrency(totals.income)} · gastos {formatCurrency(totals.expense)}
                                                {totals.withdrawn > 0 ? ` · retirada ${formatCurrency(totals.withdrawn)}` : ''}
                                                {totals.receivable > 0 ? ` · fiado ${formatCurrency(totals.receivable)}` : ''}
                                            </p>
                                            <p className={`font-semibold tabular-nums ${totals.result < 0 ? 'text-destructive' : 'text-success'}`}>Lucro {formatCurrency(totals.result)}</p>
                                        </li>
                                    )
                                })}
                            </ul>
                        )}
                        <Button size="sm" variant="outline" disabled={periods.length === 0} onClick={() => exportCSVBusiness(periods, `negocio-${space.ownerName}.csv`.replace(/\s+/g, '-').toLowerCase())}>
                            <FileDown className="h-4 w-4" aria-hidden />Baixar planilha das vendas e gastos
                        </Button>
                    </CardContent>
                </Card>
            )}
            <Card>
                <CardHeader className="print-hide">
                    <CardTitle>Histórico</CardTitle>
                </CardHeader>
                <CardContent>
                    <HistoryPanel userId={userId} space={space} sync={false} />
                </CardContent>
            </Card>
        </div>
    )
}

export default AccountantView
