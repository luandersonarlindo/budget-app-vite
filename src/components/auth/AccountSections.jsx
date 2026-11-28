import { useCallback, useEffect, useState } from 'react'
import { Download, LogOut, MonitorSmartphone, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { authClient } from '../../utils/authClient'
import { describeUserAgent } from '../../utils/devices'
import { deliverFile } from '../../utils/fileDelivery'
import { forgetSession } from '../../utils/sessionCache'
import { navigate } from '../../utils/route'
import { disconnectDevice, wipeLocalData } from '../../utils/sync'

// Seções da etapa 6 em "Minha conta": aparelhos conectados, baixar tudo e apagar a conta (RF-41), sair.
function formatDate(value) {
    return value ? new Date(value).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''
}

function Status({ message }) {
    if (!message) return null
    return (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {message.text}
        </p>
    )
}

export function DevicesCard({ currentToken }) {
    const [sessions, setSessions] = useState(null)
    const [message, setMessage] = useState(null)

    const load = useCallback(() => authClient.listSessions().then(({ data, error }) => {
        if (error) {
            setMessage({ ok: false, text: 'Não deu para listar os aparelhos agora.' })
            return
        }
        setSessions([...(data || [])].sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)))
    }), [])

    useEffect(() => {
        load()
    }, [load])

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><MonitorSmartphone className="h-5 w-5" />Aparelhos conectados</CardTitle>
                <CardDescription>Onde a sua conta está aberta. Não reconhece algum? Desconecte.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                {!sessions && !message && <p className="text-muted-foreground">Carregando…</p>}
                {sessions && (
                    <ul className="divide-y rounded-lg border">
                        {sessions.map((item) => {
                            const current = item.token === currentToken
                            return (
                                <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                                    <span>
                                        <span className="font-medium">{describeUserAgent(item.userAgent)}</span>
                                        {current && <span className="ml-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">este aparelho</span>}
                                        <span className="block text-xs text-muted-foreground">Entrou em {formatDate(item.createdAt)}</span>
                                    </span>
                                    {!current && (
                                        <Button variant="outline" size="sm" onClick={async () => {
                                            const { error } = await authClient.revokeSession({ token: item.token })
                                            setMessage(error ? { ok: false, text: 'Não deu para desconectar agora.' } : { ok: true, text: 'Aparelho desconectado.' })
                                            load()
                                        }}>Desconectar</Button>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                )}
                {sessions?.length > 1 && (
                    <Button variant="ghost" size="sm" onClick={async () => {
                        const { error } = await authClient.revokeOtherSessions()
                        setMessage(error ? { ok: false, text: 'Não deu para desconectar agora.' } : { ok: true, text: 'Os outros aparelhos foram desconectados.' })
                        load()
                    }}>Desconectar todos os outros</Button>
                )}
                <Status message={message} />
            </CardContent>
        </Card>
    )
}

export function AccountDataCard({ email }) {
    const [message, setMessage] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [confirm, setConfirm] = useState('')
    const [wipeDevice, setWipeDevice] = useState(true)
    const [busy, setBusy] = useState(false)

    async function download() {
        setMessage(null)
        const response = await fetch('/api/account/export', { credentials: 'same-origin' })
        if (!response.ok) {
            setMessage({ ok: false, text: 'Não deu para baixar agora. Tente de novo.' })
            return
        }
        const text = JSON.stringify(await response.json(), null, 2)
        const result = await deliverFile(new File([text], 'budget-app-minha-conta.json', { type: 'application/json' }), { title: 'Dados da minha conta' })
        if (result !== 'cancelled') setMessage({ ok: true, text: 'Pronto: o arquivo tem tudo o que a conta guarda. A cópia dos lançamentos vai trancada, como fica no servidor.' })
    }

    async function remove() {
        setBusy(true)
        setMessage(null)
        const response = await fetch('/api/account', {
            method: 'DELETE',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ confirm: confirm.trim() })
        })
        if (!response.ok) {
            setBusy(false)
            setMessage({ ok: false, text: (await response.json().catch(() => ({}))).error || 'Não deu para apagar agora.' })
            return
        }
        if (wipeDevice) await wipeLocalData()
        else await disconnectDevice()
        forgetSession()
        await authClient.signOut().catch(() => {})
        navigate('/', { replace: true })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Seus dados na conta</CardTitle>
                <CardDescription>Baixe tudo o que a conta guarda, ou apague a conta quando quiser.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <Button variant="outline" onClick={download}><Download className="h-4 w-4" />Baixar tudo o que a conta guarda</Button>
                {!deleting ? (
                    <Button variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleting(true)}>
                        <Trash2 className="h-4 w-4" />Apagar a conta
                    </Button>
                ) : (
                    <div className="space-y-3 rounded-lg border border-red-700/50 p-3 dark:border-red-400/50">
                        <p>
                            Isto apaga agora, sem volta, a conta {email}: o login, os aparelhos conectados, a cópia automática e os
                            códigos. Se quiser guardar seus lançamentos, salve uma cópia em arquivo antes (em "Sobre e privacidade").
                        </p>
                        <div className="flex items-start gap-2">
                            <Checkbox id="wipe-device" checked={wipeDevice} onCheckedChange={(value) => setWipeDevice(value === true)} />
                            <Label htmlFor="wipe-device">Apagar também os lançamentos deste aparelho</Label>
                        </div>
                        <div>
                            <Label className="mb-2" htmlFor="delete-confirm">Para confirmar, digite APAGAR</Label>
                            <Input id="delete-confirm" autoComplete="off" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="destructive" disabled={busy || confirm.trim() !== 'APAGAR'} onClick={remove}>Apagar a conta</Button>
                            <Button variant="ghost" disabled={busy} onClick={() => { setDeleting(false); setConfirm('') }}>Cancelar</Button>
                        </div>
                    </div>
                )}
                <Status message={message} />
            </CardContent>
        </Card>
    )
}

export function SignOutButtons() {
    const [shared, setShared] = useState(false)
    const [busy, setBusy] = useState(false)

    async function signOut(wipe) {
        setBusy(true)
        if (wipe) await wipeLocalData()
        forgetSession()
        await authClient.signOut().catch(() => {})
        navigate('/', { replace: true })
    }

    return (
        <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" disabled={busy} onClick={() => signOut(false)}><LogOut className="h-4 w-4" />Sair da conta</Button>
                <Button variant="ghost" disabled={busy} onClick={() => setShared((value) => !value)}>Celular de outra pessoa?</Button>
            </div>
            {shared && (
                <div className="space-y-2 rounded-lg border p-3 text-sm">
                    <p>
                        Se este aparelho não é seu, saia e apague os lançamentos daqui. Com a cópia automática ligada, eles continuam
                        na sua conta e voltam quando você entrar no seu aparelho.
                    </p>
                    <Button variant="destructive" size="sm" disabled={busy} onClick={() => signOut(true)}>
                        <Trash2 className="h-4 w-4" />Sair e apagar os lançamentos deste aparelho
                    </Button>
                </div>
            )}
        </div>
    )
}
