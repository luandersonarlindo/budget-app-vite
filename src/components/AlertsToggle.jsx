import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Bell, BellOff } from 'lucide-react'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Label } from './ui/label'
import { alertsDetailed, alertsEnabled, alertsSupported, backgroundAlertsAvailable, disableAlerts, enableAlerts, NEUTRAL_ALERT, refreshAlerts, setAlertsDetailed } from '../utils/alerts'

// RF-53: por padrão, aviso e lembrete não dizem nome nem valor. A pessoa vê os dois textos antes de escolher.
function DetailChoice() {
    const [detailed, setDetailed] = useState(alertsDetailed)
    return (
        <div className="space-y-2 border-t pt-3">
            <div className="flex items-start gap-2">
                <Checkbox
                    id="alerts-detail"
                    checked={detailed}
                    onCheckedChange={(value) => {
                        setAlertsDetailed(value === true)
                        setDetailed(value === true)
                        refreshAlerts()
                    }}
                />
                <div className="grid gap-1">
                    <Label htmlFor="alerts-detail" className="-my-2 py-2">Mostrar o nome da conta e o valor nos avisos e na agenda</Label>
                    <p className="text-sm text-muted-foreground text-pretty">
                        O aviso aparece com o celular bloqueado: quem pegar o celular pode ler. Deixe desmarcado se outra pessoa usa ou mexe no seu celular.
                    </p>
                </div>
            </div>
            <div className="grid gap-1 text-sm">
                <p className={detailed ? 'text-muted-foreground' : 'font-medium'}>
                    Sem detalhes{detailed ? '' : ' (agora)'}: “{NEUTRAL_ALERT.body}”
                </p>
                <p className={detailed ? 'font-medium' : 'text-muted-foreground'}>
                    Com detalhes{detailed ? ' (agora)' : ''}: “Conta vencendo: Aluguel. R$ 800,00, vence em 10/12.”
                </p>
            </div>
            <p className="text-sm text-muted-foreground text-pretty">Lembretes que já estão na agenda não mudam; para trocar o texto, apague-os na agenda e coloque de novo.</p>
        </div>
    )
}

// Liga os avisos no celular (RF-30): conta vencendo e fiado.
function AlertsToggle() {
    return (
        <div className="space-y-3">
            <AlertsSwitch />
            <DetailChoice />
        </div>
    )
}

function AlertsSwitch() {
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
                Os avisos no celular só funcionam no endereço seguro do site (que começa com https). Por enquanto, use o lembrete diário na agenda do celular, que o app oferece no topo da tela.
            </p>
        )
    }

    if (!alertsSupported()) {
        return (
            <p className="text-sm text-muted-foreground">
                Este navegador não mostra avisos do site. Use o lembrete diário na agenda do celular, que o app oferece no topo da tela.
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
                    : 'Avisa um dia antes de cada conta vencer e do fiado. Neste aparelho, o aviso aparece quando você abre o site; para lembrar com o site fechado, use o lembrete diário na agenda.'}
            </p>
            <p role="status" aria-live="polite" className="text-sm font-medium">
                {message}
            </p>
        </div>
    )
}

export default AlertsToggle
