import PageHeader from '../patterns/PageHeader'
import BudgetList from '../BudgetList'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import BarList from '../patterns/BarList'
import { calculateTotalSpent } from '../../utils/expenseCalculations'
import { budgetMonth } from '../../utils/months'

// Sobra de cada mês (entrou menos tudo o que foi gasto, pago ou não), do mais novo para o mais antigo.
function leftByMonth(budgets) {
    return [...budgets]
        .sort((a, b) => (budgetMonth(b) || '').localeCompare(budgetMonth(a) || ''))
        .slice(0, 6)
        .map((budget) => ({
            key: budget.id,
            label: budget.name,
            value: (Number(budget.value) || 0) - calculateTotalSpent((budget.categories || []).flatMap((category) => category.expenses || []))
        }))
}

// Em cima, só "Novo mês" e "Tipos de gasto" (docs/analise-essencia.md).
// A cópia e a planilha ficam num lugar só, em "Sobre e privacidade".
function BudgetListView({
    budgets,
    onNewBudget,
    onManageCategories,
    onSelectBudget,
    onDeleteBudget,
    onEditBudget,
    onCopyBudget
}) {
    return (
        <div>
            <PageHeader title="Dinheiro de casa" description="Um mês por vez: quanto entra, para onde vai e quanto sobra." className="mb-4" />
            <div className="flex flex-wrap gap-2 mb-4">
                <Button variant="default" onClick={onNewBudget}>
                    Novo mês
                </Button>
                <Button variant="outline" onClick={onManageCategories}>
                    Tipos de gasto
                </Button>
            </div>

            {budgets.length > 1 && (
                <Card className="mb-4">
                    <CardContent className="pt-6">
                        <BarList title="Sobra de cada mês" hint="Depois de pagar tudo. Barra vermelha: gastou mais do que entrou." rows={leftByMonth(budgets)} tone="sinal" />
                    </CardContent>
                </Card>
            )}

            <BudgetList
                budgets={budgets}
                onSelect={onSelectBudget}
                onDelete={onDeleteBudget}
                onEdit={onEditBudget}
                onCopy={onCopyBudget}
                onAddNew={onNewBudget}
            />
        </div>
    )
}

export default BudgetListView
