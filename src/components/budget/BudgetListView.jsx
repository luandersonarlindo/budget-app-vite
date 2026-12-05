import { ChevronDown, Download } from 'lucide-react'
import PageHeader from '../patterns/PageHeader'
import BudgetList from '../BudgetList'
import { Button } from '../ui/button'
import { ButtonGroup } from '../ui/button-group'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu'

function BudgetListView({
    budgets,
    onNewBudget,
    onManageCategories,
    onGoals,
    onDebts,
    onSelectBudget,
    onDeleteBudget,
    onEditBudget,
    onCopyBudget,
    onExportJSON,
    onExportCSV,
    onImportJSON
}) {
    return (
        <div>
            <PageHeader title="Dinheiro de casa" description="Um mês por vez: quanto entra, para onde vai e quanto sobra." className="mb-4" />
            <div className="flex flex-wrap gap-2 mb-4">
                <ButtonGroup>
                    <Button variant="default" onClick={onNewBudget}>
                        Novo mês
                    </Button>
                    <Button variant="outline" onClick={onManageCategories}>
                        Tipos de gasto
                    </Button>
                    {onGoals && (
                        <Button variant="outline" onClick={onGoals}>
                            Metas
                        </Button>
                    )}
                    {onDebts && (
                        <Button variant="outline" onClick={onDebts}>
                            Dívidas
                        </Button>
                    )}
                </ButtonGroup>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                            <Download className="h-4 w-4" />
                            Cópia e planilha
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={onExportJSON}>
                            Salvar cópia dos meses
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={onExportCSV}>
                            Baixar planilha (Excel)
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => document.getElementById('import-budget').click()}>
                            Trazer uma cópia de volta
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <input
                    id="import-budget"
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        await onImportJSON(file)
                        e.target.value = ''
                    }}
                />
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