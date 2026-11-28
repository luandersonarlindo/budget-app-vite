import { useState } from 'react'
import { Landmark } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { todayISO } from '../utils/dates'
import { monthName } from '../utils/months'
import { dasStatus, readDasPaid, setDasPaid } from '../utils/das'
import { refreshAlerts } from '../utils/alerts'

// Painel do DAS (RF-22): quanto falta para o dia 20, ou aviso de atraso, com "Já paguei".
function DasCard() {
    const [paid, setPaid] = useState(readDasPaid)
    const status = dasStatus(todayISO(), paid)
    const name = monthName(status.month).toLowerCase()

    function mark(value) {
        setDasPaid(status.month, value)
        setPaid(readDasPaid())
        refreshAlerts()
    }

    const late = status.state === 'atrasado'
    const text = {
        pago: `DAS de ${name} pago.`,
        atrasado: `O DAS de ${name} venceu no dia 20 e está atrasado. Quanto antes pagar, menor a multa.`,
        'vence-hoje': `O DAS de ${name} vence hoje.`,
        'a-vencer': `O DAS de ${name} vence dia 20 (falta${status.daysLeft !== 1 ? 'm' : ''} ${status.daysLeft} dia${status.daysLeft !== 1 ? 's' : ''}).`
    }[status.state]

    return (
        <Card className={late ? 'border-red-700/60 dark:border-red-400/60' : undefined}>
            <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                    <Landmark className={`mt-0.5 h-4 w-4 shrink-0 ${late ? 'text-red-700 dark:text-red-400' : ''}`} />
                    <div>
                        <p className={`font-medium ${late ? 'text-red-700 dark:text-red-400' : ''}`}>{text}</p>
                        {status.state !== 'pago' && (
                            <p className="text-sm text-muted-foreground">Pague pelo app do Simples Nacional (MEI) ou pelo banco.</p>
                        )}
                    </div>
                </div>
                {status.state === 'pago' ? (
                    <Button variant="ghost" size="sm" onClick={() => mark(false)}>Desfazer</Button>
                ) : (
                    <Button variant={late ? 'default' : 'outline'} onClick={() => mark(true)}>Já paguei</Button>
                )}
            </CardContent>
        </Card>
    )
}

export default DasCard
