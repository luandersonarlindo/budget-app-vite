import { useMemo, useState } from 'react'
import { ChevronDown, Download, FileText, PiggyBank } from 'lucide-react'
import AnnualReport from './AnnualReport'
import QuickAdd from './QuickAdd'
import { todayISO } from '../utils/dates'
import { formatCurrency } from '../utils/formatters'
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
import DasCard from './DasCard'
import ProfitByProduct from './ProfitByProduct'
import { listTags } from '../utils/products'
import ShareWeekButton from './ShareWeekButton'
import { businessWeekSummary } from '../utils/weekSummary'
import { isReceivable, sumValues } from '../utils/receivables'
import PeriodCharts from './PeriodCharts'
import PeriodList from './PeriodList'
import PeriodSummary from './PeriodSummary'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ConfirmDialog from './ui/confirm-dialog'
import CopyDialog from './ui/copy-dialog'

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

    const [tela, setTela] = useState('listaPeriodos')
    const [selectedPeriodId, setSelectedPeriodId] = useState(null)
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
        if (!selectedPeriod) {
            return { income: 0, expense: 0, result: 0, margin: 0 }
        }
        const totalIncome = selectedPeriod.incomes.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
        const totalExpense = selectedPeriod.expenses.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
        const result = totalIncome - totalExpense
        const margin = totalIncome > 0 ? (result / totalIncome) * 100 : 0
        const receivable = sumValues(selectedPeriod.incomes.filter(isReceivable))
        return { income: totalIncome, expense: totalExpense, result, margin, receivable }
    }, [selectedPeriod])

    const chartData = useMemo(() => {
        return periods.map(period => {
            const income = period.incomes.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
            const expense = period.expenses.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
            const result = income - expense

            return {
                name: period.name,
                income,
                expense,
                result
            }
        })
    }, [periods])

    const paretoData = useMemo(() => {
        if (!selectedPeriod || selectedPeriod.expenses.length === 0) {
            return []
        }

        // 1. Agrupar despesas por descrição
        const grouped = selectedPeriod.expenses.reduce((acc, expense) => {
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

    return (
        <div>
            {tela === 'listaPeriodos' && (
                <div className="space-y-4">
                    {importMessage && (
                        <ImportMessage message={importMessage} onClose={() => setImportMessage(null)} />
                    )}
                    {periods.length === 0 ? (
                        <EmptyState
                            icon={PiggyBank}
                            title="Nenhum período cadastrado"
                            description="Crie seu primeiro período para acompanhar receitas e despesas."
                            actionLabel="Adicionar Período"
                            onAction={() => {
                                setPeriodToEdit(null)
                                setTela('formularioPeriodo')
                            }}
                        />
                    ) : (
                        <>

                            <div className="flex flex-wrap gap-2 mb-4">
                                <Button onClick={() => { setPeriodToEdit(null); setTela('formularioPeriodo') }}>
                                    Adicionar Período
                                </Button>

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
                                            setImportMessage({ ok: true, text: importSummary(result, 'período', 'períodos') })
                                        } catch (err) {
                                            setImportMessage({ ok: false, text: err.message })
                                        }
                                        e.target.value = ''
                                    }}
                                />
                            </div>

                            <DasCard />

                            <ReceivablesPanel
                                periods={periods}
                                onMarkReceived={(periodId, incomeId) => updateIncome(periodId, incomeId, { status: 'recebido' })}
                            />

                            <Card>
                                <CardContent className="space-y-3 pt-6">
                                    <AlertsToggle />
                                    <div className="border-t pt-3">
                                        <ShareWeekButton getText={() => businessWeekSummary(periods, todayISO())} />
                                    </div>
                                </CardContent>
                            </Card>

                            <PeriodCharts chartData={chartData} />

                            <PeriodList
                                periods={periods}
                                onSelect={(periodId) => {
                                    setSelectedPeriodId(periodId)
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
                        </>
                    )}
                </div>
            )}

            {tela === 'formularioPeriodo' && (
                <PeriodForm
                    period={periodToEdit}
                    onSave={(name) => {
                        if (periodToEdit) updatePeriod(periodToEdit.id, { name })
                        else addPeriod(name)
                        setPeriodToEdit(null)
                        setTela('listaPeriodos')
                    }}
                    onCancel={() => {
                        setPeriodToEdit(null)
                        setTela('listaPeriodos')
                    }}
                />
            )}

            {tela === 'detalhePeriodo' && selectedPeriod && (
                <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-2xl font-bold">{selectedPeriod.name}</h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                onClick={() => {
                                    setIncomeToEdit(null)
                                    setTela('formularioReceita')
                                }}
                            >
                                Adicionar Receita
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setExpenseToEdit(null)
                                    setTela('formularioDespesa')
                                }}
                            >
                                Adicionar Despesa
                            </Button>
                            <Button
                                variant="ghost"
                                onClick={() => setTela('listaPeriodos')}
                            >
                                Voltar
                            </Button>
                        </div>
                    </div>

                    <QuickAdd
                        placeholder="Ex.: vendi 3 marmitas de 18 pra Joana fiado"
                        options={[{ value: 'venda', label: 'Venda (entrou)' }, { value: 'gasto', label: 'Gasto (saiu)' }]}
                        parse={parseBusinessPhrase}
                        balance={() => {
                            const parts = [`Neste período entrou ${formatCurrency(totals.income)} e saiu ${formatCurrency(totals.expense)}`]
                            parts.push(totals.result >= 0 ? `Sobrou ${formatCurrency(totals.result)}` : `Faltou ${formatCurrency(-totals.result)}`)
                            if (totals.receivable > 0) parts.push(`Ainda falta receber ${formatCurrency(totals.receivable)} de fiado`)
                            return parts.join('. ')
                        }}
                        describe={({ option, fiado, customer }) => [
                            option === 'gasto' ? 'gasto' : 'venda',
                            option !== 'gasto' && fiado && 'fiado',
                            option !== 'gasto' && customer && `cliente ${customer}`
                        ].filter(Boolean).join(', ')}
                        onAdd={({ description, value, option, fiado, customer }) => {
                            const entry = { description, value, date: todayISO() }
                            if (option === 'gasto') addExpense(selectedPeriod.id, entry)
                            else addIncome(selectedPeriod.id, { ...entry, status: fiado ? 'a_receber' : 'recebido', customer })
                        }}
                    />

                    <CloseDayCard periods={periods} onSave={(incomes) => addIncomes(selectedPeriod.id, incomes)} />

                    <PeriodSummary totals={totals} />

                    <ProfitByProduct period={selectedPeriod} />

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

                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Receitas</CardTitle>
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
                                />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Despesas</CardTitle>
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
                </div>
            )}

            {tela === 'relatorioAnual' && (
                <AnnualReport periods={periods} onBack={() => setTela('listaPeriodos')} />
            )}

            {tela === 'formularioReceita' && selectedPeriod && (
                <IncomeForm
                    income={incomeToEdit}
                    tags={listTags(periods)}
                    onSave={(income) => {
                        if (incomeToEdit) updateIncome(selectedPeriod.id, incomeToEdit.id, income)
                        else addIncome(selectedPeriod.id, income)
                        setIncomeToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={() => {
                        setIncomeToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                />
            )}

            {tela === 'formularioDespesa' && selectedPeriod && (
                <ExpenseFormBusiness
                    expense={expenseToEdit}
                    tags={listTags(periods)}
                    onSave={(expense) => {
                        if (expenseToEdit) updateExpense(selectedPeriod.id, expenseToEdit.id, expense)
                        else addExpense(selectedPeriod.id, expense)
                        setExpenseToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                    onCancel={() => {
                        setExpenseToEdit(null)
                        setTela('detalhePeriodo')
                    }}
                />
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
