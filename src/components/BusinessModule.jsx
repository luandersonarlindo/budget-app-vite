import { useMemo, useState } from 'react'
import PageHeader from './patterns/PageHeader'
import ScreenDialog from './patterns/ScreenDialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { listReceivables } from '../utils/receivables'
import ChecklistAmico from './showcase/ChecklistAmico'
import { toast } from 'sonner'
import { ArrowLeft, ChevronDown, Download, FileText } from 'lucide-react'
import AnnualReport from './AnnualReport'
import QuickAdd from './QuickAdd'
import { todayISO } from '../utils/dates'
import { parseBusinessPhrase } from '../utils/quickEntry'
import useBusiness from '../hooks/useBusiness'
import { ButtonGroup } from '../components/ui/button-group'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../components/ui/dropdown-menu'
import { exportCSVBusiness, exportJSON, importJSON } from '../utils/exportImport'
import { importSummary, mergeImported } from '../utils/importMerge'
import ImportMessage from './ImportMessage'
import EmptyState from './EmptyState'
import ExpenseListBusiness from './ExpenseListBusiness'
import ExpenseFormBusiness from './forms/ExpenseFormBusiness'
import IncomeForm from './forms/IncomeForm'
import PeriodForm from './forms/PeriodForm'
import IncomeList from './IncomeList'
import ParetoChart from './ParetoChart'
import ReceivablesPanel from './ReceivablesPanel'
import AlertsToggle from './AlertsToggle'
import CloseDayCard from './CloseDayCard'
import DasPanel from './DasPanel'
import MeiLimit from './MeiLimit'
import { buildAnnualReport } from '../utils/annualReport'
import { useBusinessSettings } from '../utils/businessSettings'
import { dasRows, dasSummary } from '../utils/das'
import ProfitByProduct from './ProfitByProduct'
import { listTags } from '../utils/products'
import ShareWeekButton from './ShareWeekButton'
import { businessWeekSummary } from '../utils/weekSummary'
import { receivePart } from '../utils/receivables'
import { businessExpenses, periodTotals, profitGaps } from '../utils/businessMath'
import PeriodCharts from './PeriodCharts'
import { CardSchedulePanel, StaffPanel, WeeklyPanel } from './BusinessExtras'
import { staffList, staffReport } from '../utils/businessExtras'
import { formatCurrency } from '../utils/formatters'
import PeriodList from './PeriodList'
import PeriodSummary from './PeriodSummary'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ConfirmDialog from './ui/confirm-dialog'
import CopyDialog from './ui/copy-dialog'
import CashierCard from './sharing/CashierCard'
import AccountantView, { AccountantCard } from './sharing/AccountantView'
import HistoryPanel from './sharing/HistoryPanel'
import { accountantSpaces, businessSpace, cashierSpaces, useSpaces } from '../utils/spaces'
import { dataOwner } from '../utils/sync'

function BusinessModule() {
    const {
        periods,
        setPeriods,
        addPeriod,
        copyPeriod,
        updatePeriod,
        removePeriod,
        addIncome,
        addIncomes,
        updateIncome,
        removeIncome,
        addExpense,
        updateExpense,
        removeExpense
    } = useBusiness()
    // Negócio dividido (passo 8): o caixa lança vendas para outra pessoa; quem divide vê o histórico.
    const spaceList = useSpaces().list
    const sharedBusiness = businessSpace(spaceList)
    const cashier = cashierSpaces(spaceList)
    const accountant = accountantSpaces(spaceList)
    const [readingSpaceId, setReadingSpaceId] = useState(null)
    const readingSpace = accountant.find((space) => space.id === readingSpaceId) || null

    const [settings, updateSettings] = useBusinessSettings()
    const dasLate = dasSummary(dasRows(settings, todayISO())).late
    const [tela, setTela] = useState('listaPeriodos')
    const [selectedPeriodId, setSelectedPeriodId] = useState(null)
    const [listTab, setListTab] = useState('periodos')
    const [periodTab, setPeriodTab] = useState('lancamentos')
    const [periodToEdit, setPeriodToEdit] = useState(null)

    const [incomeToEdit, setIncomeToEdit] = useState(null)
    const [expenseToEdit, setExpenseToEdit] = useState(null)

    const [periodToRemove, setPeriodToRemove] = useState(null)
    const [incomeToRemove, setIncomeToRemove] = useState(null)
    const [expenseToRemove, setExpenseToRemove] = useState(null)
    const [copyTarget, setCopyTarget] = useState(null)
    const [importMessage, setImportMessage] = useState(null)



    const selectedPeriod = useMemo(() => {
        return periods.find(period => period.id === selectedPeriodId) || null
    }, [periods, selectedPeriodId])

    const totals = useMemo(() => {
        return periodTotals(selectedPeriod)
    }, [selectedPeriod])

    const chartData = useMemo(() => {
        return periods.map(period => {
            const { income, expense, result } = periodTotals(period)

            return {
                name: period.name,
                income,
                expense,
                result
            }
        })
    }, [periods])

    const paretoData = useMemo(() => {
        const expensesOnly = businessExpenses(selectedPeriod?.expenses)
        if (expensesOnly.length === 0) {
            return []
        }

        // 1. Agrupar despesas por descrição (a retirada para casa não é gasto, RF-59)
        const grouped = expensesOnly.reduce((acc, expense) => {
            const key = expense.description.toLowerCase().trim()
            if (!acc[key]) {
                acc[key] = {
                    description: key.charAt(0).toUpperCase() + key.slice(1),
                    total: 0
                }
            }
            acc[key].total += Number(expense.value) || 0
            return acc
        }, {})

        // 2. Converter para array e ordenar por valor (decrescente)
        const sorted = Object.values(grouped).sort((a, b) => b.total - a.total)

        // 3. Calcular total de despesas
        const totalExpenses = sorted.reduce((sum, item) => sum + item.total, 0)

        // 4. Calcular percentual e cumulativo
        let cumulativoAcumulado = 0
        const pareto = sorted.map(item => {
            const percentual = totalExpenses > 0 ? (item.total / totalExpenses) * 100 : 0
            cumulativoAcumulado += percentual
            return {
                description: item.description,
                total: item.total,
                percentual: parseFloat(percentual.toFixed(2)),
                cumulativo: parseFloat(cumulativoAcumulado.toFixed(2))
            }
        })

        return pareto
    }, [selectedPeriod])

    const paretoDataReceitas = useMemo(() => {
        if (!selectedPeriod || selectedPeriod.incomes.length === 0) {
            return []
        }

        const grouped = selectedPeriod.incomes.reduce((acc, income) => {
            const key = income.description.toLowerCase().trim()
            if (!acc[key]) {
                acc[key] = {
                    description: key.charAt(0).toUpperCase() + key.slice(1),
                    total: 0
                }
            }
            acc[key].total += Number(income.value) || 0
            return acc
        }, {})

        const sorted = Object.values(grouped).sort((a, b) => b.total - a.total)
        const totalIncomes = sorted.reduce((sum, item) => sum + item.total, 0)

        let cumulativoAcumulado = 0
        return sorted.map(item => {
            const percentual = totalIncomes > 0 ? (item.total / totalIncomes) * 100 : 0
            cumulativoAcumulado += percentual

            return {
                description: item.description,
                total: item.total,
                percentual: parseFloat(percentual.toFixed(2)),
                cumulativo: parseFloat(cumulativoAcumulado.toFixed(2))
            }
        })
    }, [selectedPeriod])

    const receivableCount = listReceivables(periods).length

    // Formulários abrem num diálogo por cima da tela de onde vieram (docs/DESIGN.md, etapa 3).
    const base = { formularioPeriodo: 'listaPeriodos', formularioReceita: 'detalhePeriodo', formularioDespesa: 'detalhePeriodo' }[tela] || tela
    const cancelPeriodForm = () => {
        setPeriodToEdit(null)
        setTela('listaPeriodos')
    }
    const cancelIncomeForm = () => {
        setIncomeToEdit(null)
        setTela('detalhePeriodo')
    }
    const cancelExpenseForm = () => {
        setExpenseToEdit(null)
        setTela('detalhePeriodo')
    }

    return (
        <div>
            {base === 'listaPeriodos' && (
                <div className="space-y-4">
                    <PageHeader
                        title="Meu negócio"
                        description="O que vendeu, o que gastou, o fiado e se o mês deu lucro."
                        className="mb-2"
                        action={periods.length > 0 || cashier.length > 0 || accountant.length > 0 ? <Button onClick={() => { setPeriodToEdit(null); setTela('formularioPeriodo') }}>Novo período</Button> : null}
                    />
                    {importMessage && (
                        <ImportMessage message={importMessage} onClose={() => setImportMessage(null)} />
                    )}
                    {cashier.map((space) => <CashierCard key={space.id} space={space} />)}
                    {accountant.map((space) => <AccountantCard key={space.id} space={space} onOpen={() => { setReadingSpaceId(space.id); setTela('contador') }} />)}
                    {sharedBusiness && (
                        <p className="text-sm text-muted-foreground">
                            Negócio dividido{sharedBusiness.others ? ` com ${sharedBusiness.others}` : ''}. O que mudar aparece em "Histórico".
                        </p>
                    )}
                    {/* RF-25: aviso do teto do MEI a partir de 80% (some enquanto estiver longe). */}
                    <MeiLimit compact revenue={buildAnnualReport(periods, Number(todayISO().slice(0, 4))).totals.vendido} year={Number(todayISO().slice(0, 4))} startMonth={settings.meiOpened} />
                    {periods.length === 0 && (cashier.length > 0 || accountant.length > 0) ? (
                        <p className="text-sm text-muted-foreground">Para anotar um negócio seu também, toque em "Novo período".</p>
                    ) : periods.length === 0 ? (
                        <EmptyState
                            illustration={<ChecklistAmico />}
                            title="Nenhum período ainda"
                            description="Crie o primeiro período (um mês, por exemplo) para anotar as vendas e os gastos do negócio."
                            actionLabel="Criar o primeiro período"
                            onAction={() => {
                                setPeriodToEdit(null)
                                setTela('formularioPeriodo')
                            }}
                        />
                    ) : (
                        <>

                            <div className="flex flex-wrap gap-2 mb-4">
                                <Button variant="outline" onClick={() => setTela('relatorioAnual')}>
                                    <FileText className="h-4 w-4" />
                                    Relatório do ano
                                </Button>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline">
                                            <Download className="h-4 w-4" />
                                            Cópia e planilha
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onClick={() => exportJSON(periods, 'negocios.json')}>
                                            Salvar cópia dos períodos
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => exportCSVBusiness(periods, 'negocios.csv')}>
                                            Baixar planilha (Excel)
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => document.getElementById('import-business').click()}>
                                            Trazer uma cópia de volta
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <input
                                    id="import-business"
                                    type="file"
                                    accept=".json"
                                    className="hidden"
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0]
                                        if (!file) return
                                        try {
                                            const result = mergeImported(periods, await importJSON(file), 'periods')
                                            setPeriods(prev => [
                                                ...prev.map(period => result.toUpdate.find(entry => entry.id === period.id)?.item || period),
                                                ...result.toAdd
                                            ])
                                            setImportMessage(null)
                            toast.success(importSummary(result, 'período', 'períodos'))
                                        } catch (err) {
                                            setImportMessage({ ok: false, text: err.message })
                                        }
                                        e.target.value = ''
                                    }}
                                />
                            </div>

                            <Tabs value={listTab} onValueChange={setListTab}>
                                <TabsList aria-label="Partes do negócio" className="flex-wrap">
                                    <TabsTrigger value="periodos">Períodos</TabsTrigger>
                                    <TabsTrigger value="fiado">Quem me deve{receivableCount > 0 ? ` (${receivableCount})` : ''}</TabsTrigger>
                                    <TabsTrigger value="das">DAS{dasLate > 0 ? ` (${dasLate})` : ''}</TabsTrigger>
                                    <TabsTrigger value="graficos">Gráficos</TabsTrigger>
                                    {sharedBusiness && <TabsTrigger value="historico">Histórico</TabsTrigger>}
                                </TabsList>
                                <TabsContent value="periodos">
                                <PeriodList
                                    periods={periods}
                                    onSelect={(periodId) => {
                                        setSelectedPeriodId(periodId)
                                        setPeriodTab('lancamentos')
                                        setTela('detalhePeriodo')
                                    }}
                                    onEdit={(period) => {
                                        setPeriodToEdit(period)

                                        setTela('formularioPeriodo')
                                    }}
                                    onRemove={(period) => setPeriodToRemove(period)}
                                    onCopy={(period) => {
                                        setCopyTarget(period)
                                    }}
                                />
                                </TabsContent>
                                <TabsContent value="fiado" className="space-y-4">
                                <ReceivablesPanel
                                    periods={periods}
                                    onMarkReceived={(periodId, incomeId) => updateIncome(periodId, incomeId, { status: 'recebido' })}
                                    onReceivePart={(periodId, income, value) => {
                                        const patch = receivePart(income, value, todayISO())
                                        if (patch) updateIncome(periodId, income.id, patch)
                                    }}
                                />
                                <CardSchedulePanel periods={periods} />
                                <Card>
                                    <CardContent className="space-y-3 pt-6">
                                        <AlertsToggle />
                                        <div className="border-t pt-3">
                                            <ShareWeekButton getText={() => businessWeekSummary(periods, todayISO())} />
                                        </div>
                                    </CardContent>
                                </Card>
                                </TabsContent>
                                <TabsContent value="das">
                                    <DasPanel settings={settings} onChange={updateSettings} />
                                </TabsContent>
                                {sharedBusiness && (
                                    <TabsContent value="historico">
                                        <HistoryPanel userId={dataOwner()} space={sharedBusiness} />
                                    </TabsContent>
                                )}
                                <TabsContent value="graficos">
                                <PeriodCharts chartData={chartData} />
                                </TabsContent>
                            </Tabs>
                        </>
                    )}
                </div>
            )}

            {tela === 'formularioPeriodo' && (
                <ScreenDialog open title={periodToEdit ? 'Editar período' : 'Novo período'} onClose={cancelPeriodForm}>
                <PeriodForm
                    period={periodToEdit}
                    onSave={(name) => {
                        if (periodToEdit) updatePeriod(periodToEdit.id, { name })
                        else addPeriod(name)
                        setPeriodToEdit(null)
                        setTela('listaPeriodos')
                    }}
                    onCancel={cancelPeriodForm}
                />
                </ScreenDialog>
            )}

            {base === 'detalhePeriodo' && selectedPeriod && (
                <div className="space-y-6">
                    <PageHeader
                        title={selectedPeriod.name}
                        description="Vendas e gastos deste período"
                        className="mb-0"
                        before={(
                            <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={() => setTela('listaPeriodos')}>
                                <ArrowLeft className="h-4 w-4" aria-hidden />
                                Ver todos os períodos
                            </Button>
                        )}
                        action={(
                            <Button
                                onClick={() => {
                                    setIncomeToEdit(null)
                                    setTela('formularioReceita')
                                }}
                            >
                                Adicionar venda
                            </Button>
                        )}
                    >
                        <Button
                            variant="outline"
                            onClick={() => {
                                setExpenseToEdit(null)
                                setTela('formularioDespesa')
                            }}
                        >
                            Adicionar gasto
                        </Button>
                    </PageHeader>

                    <Tabs value={periodTab} onValueChange={setPeriodTab}>
                        <TabsList aria-label="Partes do período" className="flex-wrap">
                            <TabsTrigger value="lancamentos">Vendas e gastos</TabsTrigger>
                            <TabsTrigger value="resumo">Resumo e lucro</TabsTrigger>
                            <TabsTrigger value="graficos">Gráficos</TabsTrigger>
                        </TabsList>
                        <TabsContent value="lancamentos" className="space-y-6">
                        <QuickAdd
                            placeholder="Ex.: vendi 3 marmitas de 18 pra Joana fiado"
                            options={[{ value: 'venda', label: 'Venda (entrou)' }, { value: 'gasto', label: 'Gasto (saiu)' }, { value: 'retirada', label: 'Retirei para casa' }]}
                            parse={parseBusinessPhrase}
                            describe={({ option, fiado, customer }) => [
                                option === 'retirada' ? 'retirada para casa (não é gasto)' : option === 'gasto' ? 'gasto' : 'venda',
                                option !== 'gasto' && fiado && 'fiado',
                                option !== 'gasto' && customer && `cliente ${customer}`
                            ].filter(Boolean).join(', ')}
                            onAdd={({ description, value, option, fiado, customer }) => {
                                const entry = { description, value, date: todayISO() }
                                if (option === 'retirada') addExpense(selectedPeriod.id, { ...entry, kind: 'retirada' })
                                else if (option === 'gasto') addExpense(selectedPeriod.id, entry)
                                else addIncome(selectedPeriod.id, { ...entry, status: fiado ? 'a_receber' : 'recebido', customer })
                            }}
                        />

                        <CloseDayCard
                            periods={periods}
                            cardFee={Number(settings.cardFee) || 0}
                            onChangeFee={(cardFee) => updateSettings({ cardFee })}
                            onSave={(incomes, expenses = []) => {
                                if (incomes.length) addIncomes(selectedPeriod.id, incomes)
                                expenses.forEach((expense) => addExpense(selectedPeriod.id, expense))
                            }}
                        />

                        <div className="grid gap-4 md:grid-cols-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Vendas</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <IncomeList
                                        incomes={selectedPeriod.incomes}
                                        onAddNew={() => {
                                            setIncomeToEdit(null)
                                            setTela('formularioReceita')
                                        }}
                                        onEdit={(income) => {
                                            setIncomeToEdit(income)
                                            setTela('formularioReceita')
                                        }}
                                        onRemove={(income) => setIncomeToRemove({ periodId: selectedPeriod.id, income })}
                                        onMarkReceived={(income) => updateIncome(selectedPeriod.id, income.id, { status: 'recebido' })}
                                        onReceivePart={(income, value) => {
                                            const patch = receivePart(income, value, todayISO())
                                            if (patch) updateIncome(selectedPeriod.id, income.id, patch)
                                        }}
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
                                        onAddNew={() => {
                                            setExpenseToEdit(null)
                                            setTela('formularioDespesa')
                                        }}
                                        onEdit={(expense) => {
                                            setExpenseToEdit(expense)
                                            setTela('formularioDespesa')
                                        }}
                                        onRemove={(expense) => setExpenseToRemove({ periodId: selectedPeriod.id, expense })}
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
                                ...(staffReport(selectedPeriod, settings.commissions).missing > 0
                                    ? [`A comissão de quem atendeu (${formatCurrency(staffReport(selectedPeriod, settings.commissions).missing)}) ainda não está nos gastos. Anote em "Quem atendeu", logo abaixo.`]
                                    : [])
                            ]}
                        />

                        <StaffPanel
                            period={selectedPeriod}
                            commissions={settings.commissions}
                            onChangeCommissions={(commissions) => updateSettings({ commissions })}
                            onAddExpense={(expense) => addExpense(selectedPeriod.id, expense)}
                        />
                        <WeeklyPanel period={selectedPeriod} />
                        <ProfitByProduct period={selectedPeriod} />
                        </TabsContent>
                        <TabsContent value="graficos">
                        <div className="grid gap-4 lg:grid-cols-2">
                            <ParetoChart
                                paretoData={paretoDataReceitas}
                                title="De onde vem mais dinheiro"
                                subtitle="As vendas que mais trazem dinheiro aparecem primeiro. Poucas costumam somar quase tudo."
                                emptyMessage="Nenhuma receita registrada para este período."
                            />

                            <ParetoChart
                                paretoData={paretoData}
                                title="Para onde vai mais dinheiro"
                                subtitle="Os gastos que mais pesam aparecem primeiro. Cortar neles faz mais diferença."
                                emptyMessage="Nenhuma despesa registrada para este período."
                            />
                        </div>
                        </TabsContent>
                    </Tabs>
                </div>
            )}

            {tela === 'contador' && readingSpace && (
                <AccountantView userId={dataOwner()} space={readingSpace} onBack={() => setTela('listaPeriodos')} />
            )}

            {tela === 'relatorioAnual' && (
                <AnnualReport periods={periods} settings={settings} onChangeSettings={updateSettings} onBack={() => setTela('listaPeriodos')} />
            )}

            {tela === 'formularioReceita' && selectedPeriod && (
                <ScreenDialog open title={incomeToEdit ? 'Editar venda' : 'Adicionar venda'} onClose={cancelIncomeForm}>
                <IncomeForm
                    income={incomeToEdit}
                    askKind={settings.activity === 'ambos'}
                    tags={listTags(periods)}
                    staffNames={staffList(periods)}
                    onSave={(income) => {
                        if (incomeToEdit) updateIncome(selectedPeriod.id, incomeToEdit.id, income)
                        else addIncome(selectedPeriod.id, income)
                        setIncomeToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={cancelIncomeForm}
                />
                </ScreenDialog>
            )}

            {tela === 'formularioDespesa' && selectedPeriod && (
                <ScreenDialog open title={expenseToEdit ? 'Editar gasto' : 'Adicionar gasto'} onClose={cancelExpenseForm}>
                <ExpenseFormBusiness
                    expense={expenseToEdit}
                    tags={listTags(periods)}
                    onSave={(expense) => {
                        if (expenseToEdit) updateExpense(selectedPeriod.id, expenseToEdit.id, expense)
                        else addExpense(selectedPeriod.id, expense)
                        setExpenseToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={cancelExpenseForm}
                />
                </ScreenDialog>
            )}

            {periodToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover período"
                    description={`Tem certeza que deseja remover "${periodToRemove.name}"?`}
                    onCancel={() => setPeriodToRemove(null)}
                    onConfirm={() => {
                        removePeriod(periodToRemove.id)
                        if (selectedPeriodId === periodToRemove.id) {
                            setSelectedPeriodId(null)
                            setTela('listaPeriodos')
                        }
                        setPeriodToRemove(null)
                    }}
                />
            )}

            {copyTarget && (
                <CopyDialog
                    open={true}
                    initialName={`${copyTarget.name} (cópia)`}
                    onCancel={() => setCopyTarget(null)}
                    onConfirm={(name) => {
                        if (name && name.trim()) {
                            copyPeriod(copyTarget.id, name.trim())
                        } else {
                            copyPeriod(copyTarget.id)
                        }
                        setCopyTarget(null)
                    }}
                />
            )}

            {incomeToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover receita"
                    description={`Tem certeza que deseja remover "${incomeToRemove.income.description}"?`}
                    onCancel={() => setIncomeToRemove(null)}
                    onConfirm={() => {
                        removeIncome(incomeToRemove.periodId, incomeToRemove.income.id)
                        setIncomeToRemove(null)
                    }}
                />
            )}

            {expenseToRemove && (
                <ConfirmDialog
                    open={true}
                    title="Remover despesa"
                    description={`Tem certeza que deseja remover "${expenseToRemove.expense.description}"?`}
                    onCancel={() => setExpenseToRemove(null)}
                    onConfirm={() => {
                        removeExpense(expenseToRemove.periodId, expenseToRemove.expense.id)
                        setExpenseToRemove(null)
                    }}
                />
            )}
        </div>
    )
}

export default BusinessModule
