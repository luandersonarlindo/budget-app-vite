import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { formatCurrency } from '../utils/formatters'
import { businessExpenses, topGroups } from '../utils/businessMath'

function Group({ title, hint, items, empty }) {
    const { top, rest, others } = topGroups(items)
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{hint}</CardDescription>
            </CardHeader>
            <CardContent>
                {top.length === 0 ? <p className="text-sm text-muted-foreground">{empty}</p> : (
                    <ul className="divide-y rounded-md border text-sm">
                        {top.map((group) => (
                            <li key={group.name} className="flex items-baseline justify-between gap-2 p-3">
                                <span className="min-w-0 break-words">{group.name}</span>
                                <span className="shrink-0 tabular-nums">{formatCurrency(group.total)} <span className="text-muted-foreground">({group.share}%)</span></span>
                            </li>
                        ))}
                        {others > 0 && (
                            <li className="flex justify-between gap-2 p-3 text-muted-foreground">
                                <span>Outros {others}</span>
                                <span className="tabular-nums">{formatCurrency(rest)}</span>
                            </li>
                        )}
                    </ul>
                )}
            </CardContent>
        </Card>
    )
}

// De onde vem e para onde vai mais dinheiro no período: duas listas simples (docs/analise-essencia.md).
function TopLists({ period }) {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <Group title="De onde vem mais dinheiro" hint="As vendas que mais trazem dinheiro." items={period?.incomes} empty="Nenhuma venda neste período." />
            <Group title="Para onde vai mais dinheiro" hint="Os gastos que mais pesam. Cortar neles faz mais diferença." items={businessExpenses(period?.expenses)} empty="Nenhum gasto neste período." />
        </div>
    )
}

export default TopLists
