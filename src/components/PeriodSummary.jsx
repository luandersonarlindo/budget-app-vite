import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatCurrency } from '../utils/formatters'
import BarList from './patterns/BarList'
import Nota from './patterns/Nota'

// A nota do mês: o lucro é o número principal (mundo "A cédula"). Fica no topo do mês,
// acima dos botões e das abas, para a resposta "lucrei?" vir antes de tudo (crítica de 2026-12-05).
export function PeriodNota({ totals }) {
    const isPositive = totals.result >= 0
    return (
        <Nota label={isPositive ? 'Lucrei (vendi menos gastei)' : 'Gastei mais do que vendi'} value={totals.result} tone={isPositive ? undefined : 'falta'}>
            <p>Vendi {formatCurrency(totals.income)} e gastei {formatCurrency(totals.expense)}.</p>
            {totals.receivable > 0 && <p>Já recebi {formatCurrency(Math.max(totals.income - totals.receivable, 0))}; falta receber {formatCurrency(totals.receivable)}.</p>}
            {totals.income > 0 && <p>De cada R$ 100 que entraram, {totals.margin >= 0 ? 'sobraram' : 'faltaram'} {formatCurrency(Math.abs(totals.margin))}.</p>}
        </Nota>
    )
}

function PeriodSummary({ totals, gaps = [] }) {
    return (
        <div className="space-y-4">
        <Card>
            <CardHeader className="pb-0">
                <CardTitle>Resumo do mês</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">

                    {(totals.income > 0 || totals.expense > 0) && (
                        <BarList rows={[{ key: 'v', label: 'Vendi', value: totals.income, tone: 'entrada' }, { key: 'g', label: 'Gastei', value: totals.expense, tone: 'saida' }]} />
                    )}

                    <div className="space-y-2 pt-2 border-t empty:hidden">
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
                                <span className="text-muted-foreground">Falta receber (fiado)</span>
                                <span className="font-medium text-warning">
                                    {formatCurrency(totals.receivable)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* RF-59: o que costuma deixar o lucro bonito demais (S2-6). */}
                    {totals.income > 0 && (
                        <div className="border-t pt-3 text-sm" aria-label="Antes de contar com esse lucro">
                            <p className="mb-1 font-medium">{gaps.length > 0 ? 'Antes de contar com esse lucro' : 'Tudo anotado: o lucro está perto do real.'}</p>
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
        </div>
    )
}

export default PeriodSummary