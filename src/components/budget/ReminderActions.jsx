import { useState } from 'react'
import { toast } from 'sonner'
import { BellRing, CalendarPlus } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import AlertsToggle from '../AlertsToggle'
import ShareWeekButton from '../ShareWeekButton'
import { budgetWeekSummary } from '../../utils/weekSummary'
import { todayISO } from '../../utils/dates'
import { billsICS, countFixedBillsWithDate, shareCalendar, weeklyReminderICS } from '../../utils/calendar'
import { alertsDetailed } from '../../utils/alerts'

function appUrl() {
    return `${window.location.origin}${window.location.pathname}`
}

// Lembretes pela agenda do celular (RF-29): funciona sem servidor e sem permissão de notificação.
function ReminderActions({ budget }) {
    const [message, setMessage] = useState(null)
    const fixedCount = countFixedBillsWithDate(budget)

    async function share(ics, fileName, okText) {
        setMessage(null)
        if (await shareCalendar(ics, fileName)) toast.success(okText)
    }

    return (
        <Card className="mb-6">
            <CardContent className="space-y-3 pt-6">
                <p className="flex items-center gap-2 font-medium">
                    <BellRing className="h-4 w-4" />
                    Lembretes na agenda do celular
                </p>
                <p className="text-sm text-muted-foreground">
                    Estes botões colocam o lembrete na agenda do seu celular. Funciona em qualquer celular, mesmo com o site fechado.
                </p>
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        onClick={() => share(
                            weeklyReminderICS(appUrl(), new Date(), { detailed: alertsDetailed() }),
                            'lembrete-semanal.ics',
                            'Abra o arquivo na agenda e confirme: todo domingo às 19h ela vai lembrar você de anotar a semana.'
                        )}
                    >
                        <CalendarPlus className="h-4 w-4" />
                        Me lembrar toda semana
                    </Button>
                    {fixedCount > 0 && (
                        <Button
                            variant="outline"
                            onClick={() => share(
                                billsICS(budget, appUrl(), { detailed: alertsDetailed() }),
                                'contas-fixas.ics',
                                `Abra o arquivo na agenda e confirme: ${fixedCount} conta${fixedCount !== 1 ? 's' : ''} fixa${fixedCount !== 1 ? 's' : ''} com aviso um dia antes de vencer.`
                            )}
                        >
                            <CalendarPlus className="h-4 w-4" />
                            Avisar as contas fixas ({fixedCount})
                        </Button>
                    )}
                </div>
                <p role="status" aria-live="polite" className="text-sm font-medium text-success">
                    {message}
                </p>
                <div className="border-t pt-3">
                    <AlertsToggle />
                </div>
                <div className="space-y-1 border-t pt-3">
                    <ShareWeekButton getText={() => budgetWeekSummary(budget, todayISO())} />
                    <p className="text-sm text-muted-foreground">Para um desafio com amigos ou com quem divide as contas com você.</p>
                </div>
            </CardContent>
        </Card>
    )
}

export default ReminderActions
