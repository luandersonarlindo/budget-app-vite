import PageHeader from '../patterns/PageHeader'
import BudgetList from '../BudgetList'
import { Button } from '../ui/button'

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
                <Button variant={budgets.length > 0 ? 'outline' : 'default'} onClick={onNewBudget}>
                    Novo mês
                </Button>
                <Button variant="outline" onClick={onManageCategories}>
                    Tipos de gasto
                </Button>
            </div>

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
