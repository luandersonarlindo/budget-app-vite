import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Bell, BellOff } from 'lucide-react'
import { Button } from './ui/button'
import { alertsEnabled, alertsSupported, backgroundAlertsAvailable, disableAlerts, enableAlerts } from '../utils/alerts'

// Liga os avisos no celular (RF-30): conta vencendo e fiado.
function AlertsToggle() {
    const [enabled, setEnabled] = useState(alertsEnabled)
    const [background, setBackground] = useState(false)
    const [message, setMessage] = useState(null)

    useEffect(() => {
        if (enabled) backgroundAlertsAvailable().then(setBackground)
    }, [enabled])

    // Pelo IP da rede (http://192.168...) o navegador desliga avisos, instalação e modo sem internet.
    if (typeof window !== 'undefined' && !window.isSecureContext) {
        return (
            <p className="text-sm text-muted-foreground">
                Os avisos no celular só funcionam no endereço seguro do site (que começa com https). Por enquanto, use os lembretes na agenda do celular (em Dinheiro de casa, aba "Dividir e lembrar").
            </p>
        )
    }

    if (!alertsSupported()) {
        return (
            <p className="text-sm text-muted-foreground">
                Este navegador não mostra avisos do site. Use os lembretes na agenda do celular (em Dinheiro de casa, aba "Dividir e lembrar").
            </p>
        )
    }

    async function turnOn() {
        setMessage(null)
        const result = await enableAlerts()
        if (result === 'granted') {
            setEnabled(true)
            toast.success('Avisos ligados.')
        } else if (result === 'denied') {
            setMessage('O celular bloqueou os avisos. Para liberar, abra as configurações do navegador, procure "Notificações" e permita este site.')
        }
    }

    async function turnOff() {
        await disableAlerts()
        setEnabled(false)
        toast.success('Avisos desligados.')
    }

    return (
        <div className="space-y-2">
            {enabled ? (
                <Button variant="outline" onClick={turnOff}>
                    <BellOff className="h-4 w-4" />
                    Desligar avisos no celular
                </Button>
            ) : (
                <Button variant="outline" onClick={turnOn}>
                    <Bell className="h-4 w-4" />
                    Ligar avisos no celular
                </Button>
            )}
            <p className="text-sm text-muted-foreground">
                {enabled && background
                    ? 'Avisa um dia antes de cada conta vencer e do fiado, mesmo com o site fechado.'
                    : 'Avisa um dia antes de cada conta vencer e do fiado. Neste aparelho, o aviso aparece quando você abre o site; para receber com o site fechado, use os lembretes na agenda.'}
            </p>
            <p role="status" aria-live="polite" className="text-sm font-medium">
                {message}
            </p>
        </div>
    )
}

export default AlertsToggle
