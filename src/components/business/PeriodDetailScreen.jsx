import PageHeader from '../patterns/PageHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { ArrowLeft, HandCoins, Receipt } from 'lucide-react'
import MoreMenu from '../patterns/MoreMenu'
import QuickAdd from '../QuickAdd'
import { todayISO } from '../../utils/dates'
import { parseBusinessPhrase } from '../../utils/quickEntry'
import ExpenseListBusiness from '../ExpenseListBusiness'
import IncomeList from '../IncomeList'
import CloseDayCard from '../CloseDayCard'
import TopLists from '../TopLists'
import ProfitByProduct from '../ProfitByProduct'
import { StaffPanel, WeeklyPanel } from '../BusinessExtras'
import { staffReport } from '../../utils/businessExtras'
import { profitGaps } from '../../utils/businessMath'
import { formatCurrency } from '../../utils/formatters'
import PeriodSummary, { PeriodNota } from '../PeriodSummary'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { newId } from '../../utils/id'

// A tela de um mês: anotar rápido, vendas e gastos, detalhes do lucro.
// O estado (qual mês, aba, o que editar ou remover) fica no BusinessModule.
function PeriodDetailScreen({
    period: selectedPeriod,
    periods,
    totals,
    settings,
    updateSettings,
    labs,
    periodTab,
    setPeriodTab,
    onBack,
    onNewIncome,
    onEditIncome,
    onRemoveIncome,
    onNewExpense,
    onEditExpense,
    onRemoveExpense,
    actions
}) {
    const { addIncome, addIncomes, updateIncome, removeIncome, addExpense, removeExpense } = actions

    return (
        <div className="space-y-6">
            <PageHeader
                title={selectedPeriod.name}
                className="mb-0 gap-1 md:gap-3"
                before={(
                    <div className="flex items-center justify-between gap-2">
                        <Button variant="ghost" size="sm" className="-ml-2 min-h-11" onClick={onBack}>
                            <ArrowLeft className="h-4 w-4" aria-hidden />
                            Ver todos os meses
                        </Button>
                        {/* Mesmo lugar do "Mais" da casa (crítica de 2026-12-18). */}
                        <MoreMenu
                            items={[
                                { label: 'Anotar venda com detalhes', icon: HandCoins, onSelect: onNewIncome },
                                { label: 'Anotar gasto com detalhes', icon: Receipt, onSelect: onNewExpense }
                            ]}
                        />
                    </div>
                )}
            />

            <PeriodNota totals={totals} />

            {/* Mesma ordem da casa (crítica de 2026-12-05): anotar rápido antes dos formulários com detalhes e das abas. */}
            <QuickAdd
                title="Anotar venda ou gasto"
                signature={(selectedPeriod.incomes || []).length + (selectedPeriod.expenses || []).length}
                placeholder="Ex.: vendi bolo 15"
                options={[{ value: 'venda', label: 'Venda (entrou)' }, { value: 'gasto', label: 'Gasto (saiu)' }, { value: 'retirada', label: 'Retirei para casa' }]}
                parse={parseBusinessPhrase}
                describe={({ option, fiado, customer }) => [
                    option === 'retirada' ? 'retirada para casa (não é gasto)' : option === 'gasto' ? 'gasto' : 'venda',
                    option !== 'gasto' && fiado && 'fiado',
                    option !== 'gasto' && customer && `cliente ${customer}`
                ].filter(Boolean).join(', ')}
                onAdd={({ description, value, option, fiado, customer }) => {
                    const periodId = selectedPeriod.id
                    const entry = { id: newId(), description, value, date: todayISO() }
                    if (option === 'retirada' || option === 'gasto') {
                        addExpense(periodId, option === 'retirada' ? { ...entry, kind: 'retirada' } : entry)
                        return () => removeExpense(periodId, entry.id)
                    }
                    addIncome(periodId, { ...entry, status: fiado ? 'a_receber' : 'recebido', customer })
                    return () => removeIncome(periodId, entry.id)
                }}
            />

            <Tabs value={periodTab} onValueChange={setPeriodTab}>
                <TabsList aria-label="Partes do mês" className="flex-wrap">
                    <TabsTrigger value="lancamentos">Vendas e gastos</TabsTrigger>
                    <TabsTrigger value="resumo">Detalhes do lucro</TabsTrigger>
                </TabsList>
                <TabsContent value="lancamentos" className="space-y-6">

                <CloseDayCard
                    periods={periods}
                    cardFee={Number(settings.cardFee) || 0}
                    onChangeFee={(cardFee) => updateSettings({ cardFee })}
                    onSave={(incomes, expenses = []) => {
                        if (incomes.length) addIncomes(selectedPeriod.id, incomes)
                        expenses.forEach((expense) => addExpense(selectedPeriod.id, expense))
                    }}
                />

                <div className="grid gap-4 md:grid-cols-2 [&>*]:min-w-0">
                    <Card>
                        <CardHeader>
                            <CardTitle>Vendas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <IncomeList
                                incomes={selectedPeriod.incomes}
                                onAddNew={onNewIncome}
                                onEdit={onEditIncome}
                                onRemove={(income) => onRemoveIncome({ periodId: selectedPeriod.id, income })}
                                onMarkReceived={(income) => updateIncome(selectedPeriod.id, income.id, { status: 'recebido' })}
                                onUnmarkReceived={(income) => updateIncome(selectedPeriod.id, income.id, { status: 'a_receber' })}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Gastos</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ExpenseListBusiness
                                expenses={selectedPeriod.expenses}
                                onAddNew={onNewExpense}
                                onEdit={onEditExpense}
                                onRemove={(expense) => onRemoveExpense({ periodId: selectedPeriod.id, expense })}
                            />
                        </CardContent>
                    </Card>
                </div>
                </TabsContent>
                <TabsContent value="resumo" className="space-y-6">
                <PeriodSummary
                    totals={totals}
                    gaps={[
                        ...profitGaps(selectedPeriod, settings),
                        ...(labs && staffReport(selectedPeriod, settings.commissions).missing > 0
                            ? [`A comissão de quem atendeu (${formatCurrency(staffReport(selectedPeriod, settings.commissions).missing)}) ainda não está nos gastos. Anote em "Quem atendeu", logo abaixo.`]
                            : [])
                    ]}
                />

                <TopLists period={selectedPeriod} />
                {labs && (
                    <>
                        <StaffPanel
                            period={selectedPeriod}
                            commissions={settings.commissions}
                            onChangeCommissions={(commissions) => updateSettings({ commissions })}
                            onAddExpense={(expense) => addExpense(selectedPeriod.id, expense)}
                        />
                        <WeeklyPanel period={selectedPeriod} />
                    </>
                )}
                <ProfitByProduct period={selectedPeriod} />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default PeriodDetailScreen
