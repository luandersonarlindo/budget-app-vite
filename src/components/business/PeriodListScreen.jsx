import PageHeader from '../patterns/PageHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { AlertTriangle, FileText } from 'lucide-react'
import ChecklistAmico from '../showcase/ChecklistAmico'
import EmptyState from '../EmptyState'
import BarList from '../patterns/BarList'
import PeriodList from '../PeriodList'
import ReceivablesPanel from '../ReceivablesPanel'
import DasPanel from '../DasPanel'
import MeiLimit from '../MeiLimit'
import ShareWeekButton from '../ShareWeekButton'
import { CardSchedulePanel } from '../BusinessExtras'
import CashierCard from '../sharing/CashierCard'
import { AccountantCard } from '../sharing/AccountantView'
import HistoryPanel from '../sharing/HistoryPanel'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import { todayISO } from '../../utils/dates'
import { listReceivables, receivePart } from '../../utils/receivables'
import { buildAnnualReport } from '../../utils/annualReport'
import { meiAnswer } from '../../utils/businessSettings'
import { dasRows, dasSummary } from '../../utils/das'
import { businessWeekSummary } from '../../utils/weekSummary'
import { periodTotals } from '../../utils/businessMath'
import { dataOwner } from '../../utils/sync'

// Lucro de cada mês, do mais novo para o mais antigo (a mesma ordem da lista abaixo).
function profitByPeriod(periods) {
    return [...periods].reverse().slice(0, 6).map((period) => ({ key: period.id, label: period.name, value: periodTotals(period).result }))
}

// A tela inicial do Negócio: lista de meses, fiado, DAS e histórico.
// O estado (aba aberta, o que editar ou remover) fica no BusinessModule.
function PeriodListScreen({
    periods,
    settings,
    updateSettings,
    labs,
    cashier,
    accountant,
    sharedBusiness,
    listTab,
    setListTab,
    onNewPeriod,
    onOpenAccountant,
    onOpenReport,
    onSelect,
    onEdit,
    onRemove,
    onCopy,
    updateIncome
}) {
    const dasLate = dasSummary(dasRows(settings, todayISO())).late
    const meiAsked = meiAnswer(settings)
    const mei = meiAsked === true
    const receivableCount = listReceivables(periods).length

    return (
        <div className="space-y-4">
            <PageHeader
                title="Meu negócio"
                description="O que vendeu, o que gastou, o fiado e se o mês deu lucro."
                className="mb-2"
                action={periods.length > 0 || cashier.length > 0 || accountant.length > 0 ? <Button size="lg" onClick={onNewPeriod}>Novo mês</Button> : null}
            />
            {cashier.map((space) => <CashierCard key={space.id} space={space} />)}
            {accountant.map((space) => <AccountantCard key={space.id} space={space} onOpen={() => onOpenAccountant(space.id)} />)}
            {sharedBusiness && (
                <p className="text-sm text-muted-foreground">
                    Negócio dividido{sharedBusiness.others ? ` com ${sharedBusiness.others}` : ''}. O que mudar aparece em "Histórico".
                </p>
            )}
            {/* RF-25: aviso do teto do MEI a partir de 80% (some enquanto estiver longe). */}
            {mei && <MeiLimit compact revenue={buildAnnualReport(periods, Number(todayISO().slice(0, 4))).totals.vendido} year={Number(todayISO().slice(0, 4))} startMonth={settings.meiOpened} />}
            {periods.length === 0 && (cashier.length > 0 || accountant.length > 0) ? (
                <p className="text-sm text-muted-foreground">Para anotar um negócio seu também, toque em "Novo mês".</p>
            ) : periods.length === 0 ? (
                <EmptyState
                    illustration={<ChecklistAmico />}
                    title="Nenhum mês ainda"
                    description="Crie o primeiro mês para anotar as vendas e os gastos do negócio."
                    actionLabel="Criar o primeiro mês"
                    onAction={onNewPeriod}
                />
            ) : (
                <>

                    {mei && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            <Button variant="outline" onClick={onOpenReport}>
                                <FileText className="h-4 w-4" />
                                Relatório do ano
                            </Button>
                        </div>
                    )}

                    {mei && dasLate > 0 && listTab !== 'das' && (
                        <Button variant="outline" className="mb-4 h-auto min-h-11 w-full justify-start whitespace-normal text-left text-destructive" onClick={() => setListTab('das')}>
                            <AlertTriangle className="h-4 w-4 shrink-0" />
                            {dasLate} {dasLate === 1 ? 'guia do DAS vencida' : 'guias do DAS vencidas'}. Ver
                        </Button>
                    )}

                    <Tabs value={listTab} onValueChange={setListTab}>
                        <TabsList aria-label="Partes do negócio" className="flex-wrap">
                            <TabsTrigger value="periodos">Meses</TabsTrigger>
                            <TabsTrigger value="fiado">Quem me deve{receivableCount > 0 ? ` (${receivableCount})` : ''}</TabsTrigger>
                            {mei && <TabsTrigger value="das">DAS{dasLate > 0 ? ` (${dasLate})` : ''}</TabsTrigger>}
                            {sharedBusiness && <TabsTrigger value="historico">Histórico</TabsTrigger>}
                        </TabsList>
                        <TabsContent value="periodos" className="space-y-4">
                        {periods.length > 1 && (
                            <Card>
                                <CardContent>
                                    <BarList title="Lucro de cada mês" hint="Vendas menos gastos. Barra vermelha: gastou mais do que vendeu." rows={profitByPeriod(periods)} tone="sinal" />
                                </CardContent>
                            </Card>
                        )}
                        <PeriodList
                            periods={periods}
                            onSelect={onSelect}
                            onEdit={onEdit}
                            onRemove={onRemove}
                            onCopy={onCopy}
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
                    {/* Pergunta uma vez, depois da lista: o lucro vem antes (rodada 4). Quem não é MEI não vê DAS, teto nem relatório do ano. */}
                    {meiAsked === null && periods.length > 0 && (
                        <Card>
                            <CardContent className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                                <p><strong>Você é MEI (microempreendedor)?</strong> Se for, mostramos a guia do mês (DAS) e quanto você ainda pode vender no ano.</p>
                                <div className="flex shrink-0 gap-2">
                                    <Button size="sm" variant="outline" onClick={() => updateSettings({ mei: true })}>Sou MEI</Button>
                                    <Button size="sm" variant="outline" onClick={() => updateSettings({ mei: false })}>Não sou</Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                    {meiAsked === false && (
                        <Button variant="link" size="sm" className="px-0" onClick={() => updateSettings({ mei: true })}>Virou MEI? Mostrar o DAS e o relatório do ano</Button>
                    )}
                </>
            )}
        </div>
    )
}

export default PeriodListScreen
