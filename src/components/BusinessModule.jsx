import { useMemo, useState } from 'react'
import PageHeader from './patterns/PageHeader'
import ScreenDialog from './patterns/ScreenDialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { listReceivables } from '../utils/receivables'
import ChecklistAmico from './showcase/ChecklistAmico'
import { ArrowLeft, FileText } from 'lucide-react'
import AnnualReport from './AnnualReport'
import QuickAdd from './QuickAdd'
import { todayISO } from '../utils/dates'
import { parseBusinessPhrase } from '../utils/quickEntry'
import useBusiness from '../hooks/useBusiness'
import EmptyState from './EmptyState'
import ExpenseListBusiness from './ExpenseListBusiness'
import ExpenseFormBusiness from './forms/ExpenseFormBusiness'
import IncomeForm from './forms/IncomeForm'
import PeriodForm from './forms/PeriodForm'
import IncomeList from './IncomeList'
import ReceivablesPanel from './ReceivablesPanel'
import AlertsToggle from './AlertsToggle'
import CloseDayCard from './CloseDayCard'
import DasPanel from './DasPanel'
import MeiLimit from './MeiLimit'
import { buildAnnualReport } from '../utils/annualReport'
import { meiAnswer, useBusinessSettings } from '../utils/businessSettings'
import { useLabs } from '../utils/features'
import TopLists from './TopLists'
import { dasRows, dasSummary } from '../utils/das'
import ProfitByProduct from './ProfitByProduct'
import { listTags } from '../utils/products'
import ShareWeekButton from './ShareWeekButton'
import { businessWeekSummary } from '../utils/weekSummary'
import { receivePart } from '../utils/receivables'
import { periodTotals, profitGaps } from '../utils/businessMath'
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
    const meiAsked = meiAnswer(settings)
    const mei = meiAsked === true
    const labs = useLabs()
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



    const selectedPeriod = useMemo(() => {
        return periods.find(period => period.id === selectedPeriodId) || null
    }, [periods, selectedPeriodId])

    const totals = useMemo(() => {
        return periodTotals(selectedPeriod)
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
                    {cashier.map((space) => <CashierCard key={space.id} space={space} />)}
                    {accountant.map((space) => <AccountantCard key={space.id} space={space} onOpen={() => { setReadingSpaceId(space.id); setTela('contador') }} />)}
                    {sharedBusiness && (
                        <p className="text-sm text-muted-foreground">
                            Negócio dividido{sharedBusiness.others ? ` com ${sharedBusiness.others}` : ''}. O que mudar aparece em "Histórico".
                        </p>
                    )}
                    {/* Pergunta uma vez: quem não é MEI não vê DAS, teto nem relatório do ano. */}
                    {meiAsked === null && periods.length > 0 && (
                        <Card>
                            <CardContent className="flex flex-col gap-3 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
                                <p><strong>Você é MEI?</strong> Se for, o app mostra o DAS de cada mês, o teto do ano e o relatório para a declaração.</p>
                                <div className="flex shrink-0 gap-2">
                                    <Button size="sm" onClick={() => updateSettings({ mei: true })}>Sou MEI</Button>
                                    <Button size="sm" variant="outline" onClick={() => updateSettings({ mei: false })}>Não sou</Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                    {/* RF-25: aviso do teto do MEI a partir de 80% (some enquanto estiver longe). */}
                    {mei && <MeiLimit compact revenue={buildAnnualReport(periods, Number(todayISO().slice(0, 4))).totals.vendido} year={Number(todayISO().slice(0, 4))} startMonth={settings.meiOpened} />}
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

                            {mei && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <Button variant="outline" onClick={() => setTela('relatorioAnual')}>
                                        <FileText className="h-4 w-4" />
                                        Relatório do ano
                                    </Button>
                                </div>
                            )}

                            <Tabs value={listTab} onValueChange={setListTab}>
                                <TabsList aria-label="Partes do negócio" className="flex-wrap">
                                    <TabsTrigger value="periodos">Períodos</TabsTrigger>
                                    <TabsTrigger value="fiado">Quem me deve{receivableCount > 0 ? ` (${receivableCount})` : ''}</TabsTrigger>
                                    {mei && <TabsTrigger value="das">DAS{dasLate > 0 ? ` (${dasLate})` : ''}</TabsTrigger>}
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
                                {labs && <CardSchedulePanel periods={periods} />}
                                <Card>
                                    <CardContent className="space-y-3 pt-6">
                                        <AlertsToggle />
                                        <div className="border-t pt-3">
                                            <ShareWeekButton getText={() => businessWeekSummary(periods, todayISO())} />
                                        </div>
                                    </CardContent>
                                </Card>
                                </TabsContent>
                                {mei && (
                                    <TabsContent value="das" className="space-y-3">
                                        <DasPanel settings={settings} onChange={updateSettings} />
                                        <Button variant="ghost" size="sm" onClick={() => { updateSettings({ mei: false }); setListTab('periodos') }}>Não sou MEI: esconder o DAS</Button>
                                    </TabsContent>
                                )}
                                {sharedBusiness && (
                                    <TabsContent value="historico">
                                        <HistoryPanel userId={dataOwner()} space={sharedBusiness} />
                                    </TabsContent>
                                )}
                            </Tabs>
                            {meiAsked === false && (
                                <Button variant="link" size="sm" className="px-0" onClick={() => updateSettings({ mei: true })}>Virou MEI? Mostrar o DAS e o relatório do ano</Button>
                            )}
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
                    extras={labs}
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
