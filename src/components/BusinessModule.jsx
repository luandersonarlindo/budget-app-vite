import { useMemo, useState } from 'react'
import PageHeader from './patterns/PageHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { listReceivables } from '../utils/receivables'
import ChecklistAmico from './showcase/ChecklistAmico'
import { FileText } from 'lucide-react'
import AnnualReport from './AnnualReport'
import { todayISO } from '../utils/dates'
import useBusiness from '../hooks/useBusiness'
import EmptyState from './EmptyState'
import ReceivablesPanel from './ReceivablesPanel'
import DasPanel from './DasPanel'
import MeiLimit from './MeiLimit'
import { buildAnnualReport } from '../utils/annualReport'
import { meiAnswer, useBusinessSettings } from '../utils/businessSettings'
import { useLabs } from '../utils/features'
import BarList from './patterns/BarList'
import { dasRows, dasSummary } from '../utils/das'
import ShareWeekButton from './ShareWeekButton'
import { businessWeekSummary } from '../utils/weekSummary'
import { receivePart } from '../utils/receivables'
import { periodTotals } from '../utils/businessMath'
import { CardSchedulePanel } from './BusinessExtras'
import PeriodList from './PeriodList'
import BusinessDialogs from './business/BusinessDialogs'
import PeriodDetailScreen from './business/PeriodDetailScreen'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import CashierCard from './sharing/CashierCard'
import AccountantView, { AccountantCard } from './sharing/AccountantView'
import HistoryPanel from './sharing/HistoryPanel'
import { accountantSpaces, businessSpace, cashierSpaces, useSpaces } from '../utils/spaces'
import { dataOwner } from '../utils/sync'

// Lucro de cada período, do mais novo para o mais antigo (a mesma ordem da lista abaixo).
function profitByPeriod(periods) {
    return [...periods].reverse().slice(0, 6).map((period) => ({ key: period.id, label: period.name, value: periodTotals(period).result }))
}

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
    return (
        <div>
            {base === 'listaPeriodos' && (
                <div className="space-y-4">
                    <PageHeader
                        title="Meu negócio"
                        description="O que vendeu, o que gastou, o fiado e se o mês deu lucro."
                        className="mb-2"
                        action={periods.length > 0 || cashier.length > 0 || accountant.length > 0 ? <Button variant="outline" onClick={() => { setPeriodToEdit(null); setTela('formularioPeriodo') }}>Novo período</Button> : null}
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
                            <CardContent className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                                <p><strong>Você é MEI?</strong> Se for, o app mostra o DAS de cada mês, o teto do ano e o relatório para a declaração.</p>
                                <div className="flex shrink-0 gap-2">
                                    <Button size="sm" variant="outline" onClick={() => updateSettings({ mei: true })}>Sou MEI</Button>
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
                                <TabsContent value="periodos" className="space-y-4">
                                {periods.length > 1 && (
                                    <Card>
                                        <CardContent>
                                            <BarList title="Lucro de cada período" hint="Vendas menos gastos. Barra vermelha: gastou mais do que vendeu." rows={profitByPeriod(periods)} tone="sinal" />
                                        </CardContent>
                                    </Card>
                                )}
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
                                <ShareWeekButton getText={() => businessWeekSummary(periods, todayISO())} />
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

            {base === 'detalhePeriodo' && selectedPeriod && (
                <PeriodDetailScreen
                    period={selectedPeriod}
                    periods={periods}
                    totals={totals}
                    settings={settings}
                    updateSettings={updateSettings}
                    labs={labs}
                    periodTab={periodTab}
                    setPeriodTab={setPeriodTab}
                    onBack={() => setTela('listaPeriodos')}
                    onNewIncome={() => { setIncomeToEdit(null); setTela('formularioReceita') }}
                    onEditIncome={(income) => { setIncomeToEdit(income); setTela('formularioReceita') }}
                    onRemoveIncome={setIncomeToRemove}
                    onNewExpense={() => { setExpenseToEdit(null); setTela('formularioDespesa') }}
                    onEditExpense={(expense) => { setExpenseToEdit(expense); setTela('formularioDespesa') }}
                    onRemoveExpense={setExpenseToRemove}
                    actions={{ addIncome, addIncomes, updateIncome, removeIncome, addExpense, removeExpense }}
                />
            )}

            {tela === 'contador' && readingSpace && (
                <AccountantView userId={dataOwner()} space={readingSpace} onBack={() => setTela('listaPeriodos')} />
            )}

            {tela === 'relatorioAnual' && (
                <AnnualReport periods={periods} settings={settings} onChangeSettings={updateSettings} onBack={() => setTela('listaPeriodos')} />
            )}


            <BusinessDialogs
                tela={tela}
                setTela={setTela}
                periods={periods}
                selectedPeriod={selectedPeriod}
                selectedPeriodId={selectedPeriodId}
                setSelectedPeriodId={setSelectedPeriodId}
                settings={settings}
                labs={labs}
                periodToEdit={periodToEdit}
                setPeriodToEdit={setPeriodToEdit}
                incomeToEdit={incomeToEdit}
                setIncomeToEdit={setIncomeToEdit}
                expenseToEdit={expenseToEdit}
                setExpenseToEdit={setExpenseToEdit}
                periodToRemove={periodToRemove}
                setPeriodToRemove={setPeriodToRemove}
                incomeToRemove={incomeToRemove}
                setIncomeToRemove={setIncomeToRemove}
                expenseToRemove={expenseToRemove}
                setExpenseToRemove={setExpenseToRemove}
                copyTarget={copyTarget}
                setCopyTarget={setCopyTarget}
                actions={{ addPeriod, copyPeriod, updatePeriod, removePeriod, addIncome, updateIncome, removeIncome, addExpense, updateExpense, removeExpense }}
            />
        </div>
    )
}

export default BusinessModule
