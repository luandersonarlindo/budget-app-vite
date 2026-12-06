import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import BarList from './patterns/BarList'
import { businessExpenses, topGroups } from '../utils/businessMath'

function Group({ title, hint, items, empty, tone }) {
    const { top, rest, others } = topGroups(items)
    const rows = [
        ...top.map((group) => ({ key: group.name, label: group.name, value: group.total })),
        ...(others > 0 ? [{ key: 'outros', label: `Outros ${others}`, value: rest }] : [])
    ]
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{hint}</CardDescription>
            </CardHeader>
            <CardContent>
                {rows.length === 0 ? <p className="text-sm text-muted-foreground">{empty}</p> : <BarList rows={rows} tone={tone} />}
            </CardContent>
        </Card>
    )
}

// De onde vem e para onde vai mais dinheiro no período, em barras (docs/analise-essencia.md; gráficos de volta em 2026-12-05).
function TopLists({ period }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 [&>*]:min-w-0">
            <Group title="De onde vem mais dinheiro" hint="As vendas que mais trazem dinheiro." items={period?.incomes} tone="serie" empty="Nenhuma venda neste período." />
            <Group title="Para onde vai mais dinheiro" hint="Os gastos que mais pesam. Cortar neles faz mais diferença." items={businessExpenses(period?.expenses)} tone="serie" empty="Nenhum gasto neste período." />
        </div>
    )
}

export default TopLists
