import { useMemo, useState } from 'react'
import useBackSteps from '../hooks/useBackSteps'
import AnnualReport from './AnnualReport'
import useBusiness from '../hooks/useBusiness'
import { useBusinessSettings } from '../utils/businessSettings'
import { useLabs } from '../utils/features'
import { periodTotals } from '../utils/businessMath'
import BusinessDialogs from './business/BusinessDialogs'
import PeriodDetailScreen from './business/PeriodDetailScreen'
import PeriodListScreen from './business/PeriodListScreen'
import AccountantView from './sharing/AccountantView'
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

    // Formulários abrem num diálogo por cima da tela de onde vieram (docs/DESIGN.md, etapa 3).
    const base = { formularioPeriodo: 'listaPeriodos', formularioReceita: 'detalhePeriodo', formularioDespesa: 'detalhePeriodo' }[tela] || tela
    // Botão Voltar do celular: formulário → tela de baixo → lista.
    useBackSteps(tela === 'listaPeriodos' ? 0 : tela !== base && base !== 'listaPeriodos' ? 2 : 1, () => setTela(tela !== base ? base : 'listaPeriodos'))
    return (
        <div>
            {base === 'listaPeriodos' && (
                <PeriodListScreen
                    periods={periods}
                    settings={settings}
                    updateSettings={updateSettings}
                    labs={labs}
                    cashier={cashier}
                    accountant={accountant}
                    sharedBusiness={sharedBusiness}
                    listTab={listTab}
                    setListTab={setListTab}
                    onNewPeriod={() => { setPeriodToEdit(null); setTela('formularioPeriodo') }}
                    onOpenAccountant={(spaceId) => { setReadingSpaceId(spaceId); setTela('contador') }}
                    onOpenReport={() => setTela('relatorioAnual')}
                    onSelect={(periodId) => {
                        setSelectedPeriodId(periodId)
                        setPeriodTab('lancamentos')
                        setTela('detalhePeriodo')
                    }}
                    onEdit={(period) => { setPeriodToEdit(period); setTela('formularioPeriodo') }}
                    onRemove={setPeriodToRemove}
                    onCopy={setCopyTarget}
                    updateIncome={updateIncome}
                />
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
