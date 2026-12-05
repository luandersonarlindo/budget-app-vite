import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatCurrency } from '../utils/formatters'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function PeriodSummary({ totals, gaps = [] }) {
    const pieData = [
        { name: 'Receitas', value: totals.income },
        { name: 'Gastos', value: totals.expense }
    ]

    const isPositive = totals.result >= 0

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle>Resumo do período</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Lucro (vendas menos gastos)</p>
                        <p className={`text-4xl font-bold ${isPositive ? 'text-success' : 'text-destructive'}`}>
                            {formatCurrency(totals.result)}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                            De cada R$ 100 que entraram, {totals.margin >= 0 ? 'sobraram' : 'faltaram'} {formatCurrency(Math.abs(totals.margin))}
                        </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Vendas</span>
                            <span className="font-medium text-success">
                                {formatCurrency(totals.income)}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Gastos do negócio</span>
                            <span className="font-medium text-destructive">
                                {formatCurrency(totals.expense)}
                            </span>
                        </div>
                        {totals.withdrawn > 0 && (
                            <>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Retirei para casa (não é gasto)</span>
                                    <span className="font-medium">{formatCurrency(totals.withdrawn)}</span>
                                </div>
                                <div className="flex justify-between border-t pt-2 text-sm">
                                    <span className="text-muted-foreground">Ficou no negócio</span>
                                    <span className={`font-semibold ${totals.kept < 0 ? 'text-destructive' : ''}`}>{formatCurrency(totals.kept)}</span>
                                </div>
                            </>
                        )}
                        {totals.receivable > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Ainda a receber (fiado)</span>
                                <span className="font-medium text-warning">
                                    {formatCurrency(totals.receivable)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* RF-59: o que costuma deixar o lucro bonito demais (S2-6). */}
                    {totals.income > 0 && (
                        <div className="rounded-md border p-3 text-sm" aria-label="O que falta para o lucro ser real">
                            <p className="mb-1 font-medium">{gaps.length > 0 ? 'O que falta para o lucro ser real' : 'Tudo anotado: o lucro está perto do real.'}</p>
                            {gaps.length > 0 && (
                                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                                    {gaps.map((gap) => <li key={gap}>{gap}</li>)}
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                <div className="h-64">
                    {totals.income === 0 && totals.expense === 0 ? (
                        <p className="text-sm text-muted-foreground">Nenhum dado para exibir.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <defs>
                                    <linearGradient id="gradReceitas" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--viz-entrada)" stopOpacity={0.9} />
                                        <stop offset="95%" stopColor="var(--viz-entrada)" stopOpacity={0.5} />
                                    </linearGradient>
                                    <linearGradient id="gradDespesas" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--viz-saida)" stopOpacity={0.9} />
                                        <stop offset="95%" stopColor="var(--viz-saida)" stopOpacity={0.5} />
                                    </linearGradient>
                                </defs>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={3}
                                    strokeWidth={0}
                                >
                                    <Cell fill="url(#gradReceitas)" />
                                    <Cell fill="url(#gradDespesas)" />
                                </Pie>
                                <Tooltip
                                    formatter={(value) => formatCurrency(value)}
                                    contentStyle={{
                                        borderRadius: '8px',
                                        border: '1px solid var(--border)',
                                        background: 'var(--background)',
                                        fontSize: '13px'
                                    }}
                                />
                                <Legend
                                    iconType="circle"
                                    iconSize={8}
                                    formatter={(value) => (
                                        <span style={{ fontSize: '13px' }}>{value}</span>
                                    )}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default PeriodSummary