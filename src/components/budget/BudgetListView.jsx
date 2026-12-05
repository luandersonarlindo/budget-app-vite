import { ChevronDown } from 'lucide-react'
import PageHeader from '../patterns/PageHeader'
import BudgetList from '../BudgetList'
import { Button } from '../ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu'

// Em cima, só "Novo mês". Metas, dívidas e tipos de gasto ficam no "Mais" (docs/analise-essencia.md).
// A cópia e a planilha ficam num lugar só, em "Sobre e privacidade".
function BudgetListView({
    budgets,
    onNewBudget,
    onManageCategories,
    onGoals,
    onDebts,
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
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                            Mais
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={onDebts}>Dívidas e parcelas</DropdownMenuItem>
                        <DropdownMenuItem onClick={onGoals}>Metas</DropdownMenuItem>
                        <DropdownMenuItem onClick={onManageCategories}>Tipos de gasto</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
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
