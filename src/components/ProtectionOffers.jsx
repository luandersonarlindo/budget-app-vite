import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { BellRing, CloudUpload, KeyRound, Lock } from 'lucide-react'
import { Button } from './ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import PinSettings from './PinSettings'
import { PIN_SETTINGS_EVENT } from '../utils/pin'
import { authClient } from '../utils/authClient'
import { isOldSite } from '../utils/address'
import { hasUserData } from '../utils/backup'
import { todayISO } from '../utils/dates'
import { hasPin, pinSupported } from '../utils/pin'
import { vaultStatus } from '../utils/sync'
import { alertsDetailed } from '../utils/alerts'
import { dailyReminderICS, shareCalendar } from '../utils/calendar'
import { answerOffer, nextOffer, noteData, readOffers, snoozeUnlock } from '../utils/offers'

const HOURS = [8, 12, 19, 21]

function appUrl() {
    return `${window.location.origin}${window.location.pathname}`
}

// Um cartão discreto no topo do app, uma oferta por vez (RF-54) e o aviso de celular novo (RF-55).
// Nada liga sozinho: "Agora não" guarda a escolha por 30 dias (D9), e tudo continua em "Sobre" e "Minha conta".
function ProtectionOffers({ onGo, module, fallback = null }) {
    const { data: session } = authClient.useSession()
    const userId = isOldSite() ? null : session?.user?.id
    const [vault, setVault] = useState(null)
    const [state, setState] = useState(readOffers)
    const [pinOpen, setPinOpen] = useState(false)
    const [hour, setHour] = useState(19)
    const today = todayISO()
    const hasData = hasUserData()

    // Situação da cópia na conta; sem internet fica desconhecida e nada sobre a cópia é oferecido.
    useEffect(() => {
        if (!userId) return undefined
        let alive = true
        vaultStatus(userId).then(({ status }) => { if (alive) setVault(status) }).catch(() => { if (alive) setVault(null) })
        return () => { alive = false }
    }, [userId, module])

    // O dia do primeiro lançamento: usado já nesta tela e guardado no aparelho.
    const current = hasData && !state.firstDataDay ? { ...state, firstDataDay: today } : state
    useEffect(() => {
        if (hasData) noteData(readOffers(), true, today)
    }, [hasData, today])

    const offer = nextOffer(current, { today, pinSupported: pinSupported(), pinOn: hasPin(), hasData, vault })
    if (!offer && !pinOpen) return fallback
    // Na própria página "Minha conta" o cartão da cópia já pede o código: o aviso repetido sai (rodada 6).
    if (offer === 'unlock' && module === 'account' && !pinOpen) return fallback

    const answer = (kind, value) => setState(answerOffer(current, kind, value, today))

    const box = (icon, text, actions) => (
        <div className="mx-4 mt-4 flex flex-col gap-3 rounded-md border border-primary/40 bg-primary/5 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
                {icon}
                <div className="space-y-1">{text}</div>
            </div>
            <div className="flex shrink-0 flex-wrap items-end gap-2">{actions}</div>
        </div>
    )
    const later = (kind) => (
        <Button size="sm" variant="ghost" onClick={() => answer(kind, 'later')}>Agora não</Button>
    )

    return (
        <>
            {offer === 'unlock' && box(
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />,
                <>
                    <p className="font-medium">Sua conta tem uma cópia guardada.</p>
                    <p>Digite o código para trazer seus lançamentos para este aparelho.</p>
                </>,
                <>
                    <Button size="sm" onClick={() => onGo('account')}>Digitar o código</Button>
                    <Button size="sm" variant="ghost" onClick={() => setState(snoozeUnlock(current, today))}>Agora não</Button>
                </>
            )}

            {offer === 'pin' && box(
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />,
                <>
                    <p className="font-medium">Alguém mais usa este celular?</p>
                    <p>Ligue uma senha (PIN) para abrir o app. Ela também é pedida quando você volta de outro app.</p>
                </>,
                <>
                    <Button size="sm" onClick={() => { answer('pin', 'yes'); setPinOpen(true) }}>Ligar o PIN</Button>
                    {later('pin')}
                </>
            )}

            {offer === 'vault' && box(
                <CloudUpload className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />,
                <>
                    <p className="font-medium">Para não perder se o celular sumir</p>
                    <p>Guarde uma cópia na sua conta. Ela sai trancada deste aparelho: nem quem cuida do servidor consegue ler.</p>
                </>,
                <>
                    <Button size="sm" onClick={() => { answer('vault', 'yes'); onGo('account') }}>Ligar a cópia</Button>
                    {later('vault')}
                </>
            )}

            {offer === 'reminder' && box(
                <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />,
                <>
                    <p className="font-medium">Quer que eu te lembre de anotar?</p>
                    <p>Um lembrete por dia na agenda do celular. Funciona mesmo com o app fechado.</p>
                </>,
                <>
                    <div>
                        <Label className="mb-1 text-xs" htmlFor="offer-hour">Horário</Label>
                        <Select value={String(hour)} onValueChange={(value) => setHour(Number(value))}>
                            <SelectTrigger id="offer-hour" size="sm" className="w-24">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {HOURS.map((value) => <SelectItem key={value} value={String(value)}>{value}h</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <Button size="sm" onClick={async () => {
                        if (await shareCalendar(dailyReminderICS(appUrl(), hour, new Date(), { detailed: alertsDetailed() }), 'lembrete-diario.ics')) {
                            answer('reminder', 'yes')
                            toast.success(`Abra o arquivo na agenda e confirme: todo dia às ${hour}h ela vai lembrar você de anotar.`)
                        }
                    }}>
                        Colocar na agenda
                    </Button>
                    {later('reminder')}
                </>
            )}

            <Dialog open={pinOpen} onOpenChange={setPinOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Senha para abrir o app</DialogTitle>
                        <DialogDescription>Fica só neste aparelho. Dá para mudar ou desligar depois, em "Sobre e privacidade".</DialogDescription>
                    </DialogHeader>
                    <PinSettings startEditing onChange={() => window.dispatchEvent(new Event(PIN_SETTINGS_EVENT))} />
                </DialogContent>
            </Dialog>
        </>
    )
}

export default ProtectionOffers
