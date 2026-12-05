import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatCurrency } from '../utils/formatters'

function PeriodSummary({ totals, gaps = [] }) {
    const isPositive = totals.result >= 0

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle>Resumo do período</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Lucro (vendas menos gastos)</p>
                        <p className={`text-[min(2.25rem,11vw)] font-bold tabular-nums ${isPositive ? 'text-success' : 'text-destructive'}`}>
                            {formatCurrency(totals.result)}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                            De cada R$ 100 que entraram, {totals.margin >= 0 ? 'sobraram' : 'faltaram'} {formatCurrency(Math.abs(totals.margin))}
                        </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t">
                        <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                            <span className="text-muted-foreground">Vendas</span>
                            <span className="font-medium text-success">
                                {formatCurrency(totals.income)}
                            </span>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                            <span className="text-muted-foreground">Gastos do negócio</span>
                            <span className="font-medium text-destructive">
                                {formatCurrency(totals.expense)}
                            </span>
                        </div>
                        {totals.withdrawn > 0 && (
                            <>
                                <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                                    <span className="text-muted-foreground">Retirei para casa (não é gasto)</span>
                                    <span className="font-medium">{formatCurrency(totals.withdrawn)}</span>
                                </div>
                                <div className="flex flex-wrap justify-between gap-x-3 border-t pt-2 text-sm">
                                    <span className="text-muted-foreground">Ficou no negócio</span>
                                    <span className={`font-semibold ${totals.kept < 0 ? 'text-destructive' : ''}`}>{formatCurrency(totals.kept)}</span>
                                </div>
                            </>
                        )}
                        {totals.receivable > 0 && (
                            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                                <span className="text-muted-foreground">Ainda a receber (fiado)</span>
                                <span className="font-medium text-warning">
                                    {formatCurrency(totals.receivable)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* RF-59: o que costuma deixar o lucro bonito demais (S2-6). */}
                    {totals.income > 0 && (
                        <div className="border-t pt-3 text-sm" aria-label="O que falta para o lucro ser real">
                            <p className="mb-1 font-medium">{gaps.length > 0 ? 'O que falta para o lucro ser real' : 'Tudo anotado: o lucro está perto do real.'}</p>
                            {gaps.length > 0 && (
                                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                                    {gaps.map((gap) => <li key={gap}>{gap}</li>)}
                                </ul>
                            )}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default PeriodSummary