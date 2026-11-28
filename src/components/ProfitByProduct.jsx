import { Tags } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatCurrency } from '../utils/formatters'
import { profitByProduct } from '../utils/products'

// Lucro por produto (RF-23): só aparece quando alguma venda tem produto ou custo informado.
function ProfitByProduct({ period }) {
    const rows = profitByProduct(period)
    const used = (period?.incomes || []).some((income) => income.tag?.trim() || Number(income.cost) > 0)
    if (!used || rows.length === 0) return null

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                    <Tags className="h-4 w-4" />
                    Lucro por produto
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Lucro = o que vendeu menos o custo das vendas e os gastos marcados para o produto.
                </p>
            </CardHeader>
            <CardContent className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b text-left text-muted-foreground">
                            <th className="py-1.5 font-medium">Produto</th>
                            <th className="py-1.5 text-right font-medium">Vendeu</th>
                            <th className="py-1.5 text-right font-medium">Custou</th>
                            <th className="py-1.5 text-right font-medium">Lucro</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.name} className="border-b last:border-0">
                                <td className="py-1.5">
                                    {row.name}
                                    <span className="block text-xs text-muted-foreground">{row.count} venda{row.count !== 1 ? 's' : ''}</span>
                                </td>
                                <td className="py-1.5 text-right">{formatCurrency(row.sold)}</td>
                                <td className="py-1.5 text-right">{row.hasCost ? formatCurrency(row.cost) : '—'}</td>
                                <td className={`py-1.5 text-right font-medium ${row.hasCost && row.profit < 0 ? 'text-red-700 dark:text-red-400' : ''}`}>
                                    {row.hasCost
                                        ? <>{formatCurrency(row.profit)}<span className="block text-xs font-normal text-muted-foreground">{Math.round(row.margin)}% do que vendeu</span></>
                                        : <span className="text-xs font-normal text-muted-foreground">informe o custo</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </CardContent>
        </Card>
    )
}

export default ProfitByProduct
