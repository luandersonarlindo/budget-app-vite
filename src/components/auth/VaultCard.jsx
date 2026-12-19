import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { CloudUpload, KeyRound, Lock, RefreshCw, Smartphone } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import {
    createDeviceCode, disconnectDevice, renewRecoveryCode, restartVault, setupVault, syncNow, unlockVault, vaultStatus
} from '../../utils/sync'
import { setSyncStatus, useSyncStatus } from '../../utils/syncStatus'
import TrustedPeople from './TrustedPeople'
import CodeBox from './CodeBox'

// "Cópia automática na conta" (etapa 5): ligar, destravar num aparelho novo, ligar outro aparelho.
function formatTime(iso) {
    if (!iso) return null
    const date = new Date(iso)
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

function VaultCard({ userId, onChange }) {
    const sync = useSyncStatus()
    const [status, setStatus] = useState('loading')
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState(null)
    const [recoveryCode, setRecoveryCode] = useState(null)
    const [deviceCode, setDeviceCode] = useState(null)
    const [code, setCode] = useState('')
    const [confirmRestart, setConfirmRestart] = useState(false)

    const refresh = useCallback(async () => {
        try {
            setStatus((await vaultStatus(userId)).status)
        } catch {
            setStatus('offline')
        }
    }, [userId])

    useEffect(() => { refresh() }, [refresh])

    async function run(action) {
        setBusy(true)
        setMessage(null)
        try {
            await action()
            onChange?.()
        } catch (error) {
            setMessage({ ok: false, text: error?.message || 'Não deu certo agora. Tente de novo.' })
        } finally {
            setBusy(false)
        }
    }

    const status_ = message && (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-success' : 'text-destructive'}`}>
            {message.text}
        </p>
    )

    const header = (
        <CardHeader>
            <CardTitle className="flex items-start gap-2"><CloudUpload className="mt-0.5 h-5 w-5 shrink-0" />Cópia automática na conta</CardTitle>
            <CardDescription>
                Seus lançamentos são trancados neste aparelho antes de subir. Nem quem cuida do servidor consegue ler.
            </CardDescription>
        </CardHeader>
    )

    if (recoveryCode) {
        return (
            <Card>
                {header}
                <CardContent>
                    <CodeBox code={recoveryCode} title="Seu código de recuperação" onDone={() => { setRecoveryCode(null); refresh() }}>
                        <p className="text-sm text-muted-foreground">
                            <strong>Escreva no papel e guarde em dois lugares</strong> (por exemplo, em casa e com alguém de confiança). Não
                            tire print: se o celular sumir, o print vai junto. Ele é o único jeito de abrir a cópia se você perder todos os
                            aparelhos. <strong>Nós não temos como recuperar.</strong> Ele aparece só agora.
                        </p>
                    </CodeBox>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            {header}
            <CardContent className="space-y-4 text-sm">
                {status === 'loading' && <p className="text-muted-foreground">Carregando…</p>}

                {status === 'offline' && <p>Sem conexão com a conta agora. O app continua funcionando neste aparelho.</p>}

                {status === 'other-account' && (
                    <p>
                        Os lançamentos deste aparelho são de outra conta. Para usar a cópia automática aqui, entre com aquela conta.
                        Nada foi misturado.
                    </p>
                )}

                {status === 'needs-setup' && (
                    <>
                        <p>Ligue para guardar uma cópia sozinha a cada mudança e ver o mesmo conteúdo em outro aparelho. O que já está aqui sobe junto.</p>
                        <Button disabled={busy} onClick={() => run(async () => {
                            setRecoveryCode(await setupVault(userId))
                        })}>
                            <Lock className="h-4 w-4" />Ligar a cópia automática
                        </Button>
                    </>
                )}

                {status === 'needs-unlock' && (
                    <form className="space-y-3" onSubmit={(event) => {
                        event.preventDefault()
                        run(async () => {
                            const result = await unlockVault(userId, code)
                            setCode('')
                            toast.success(result === 'pending'
                                ? 'Aparelho ligado. A cópia chega quando a conexão voltar; se demorar, toque em "Copiar agora".'
                                : 'Pronto: a cópia da conta chegou neste aparelho.')
                            refresh()
                        })
                    }}>
                        <p>Sua conta já tem uma cópia. Para trazer os lançamentos para este aparelho, digite o <strong>código de recuperação</strong>, o que apareceu quando a cópia foi ligada. Sem ele ninguém abre a cópia, nem nós. Guarde num papel.</p>
                        <div>
                            <Label className="mb-2" htmlFor="vault-code">Código</Label>
                            <Input id="vault-code" autoComplete="off" autoCapitalize="characters" spellCheck={false} className="font-mono uppercase" value={code} onChange={(event) => setCode(event.target.value)} placeholder="XXXX-XXXX-…" />
                        </div>
                        <Button type="submit" disabled={busy || code.trim().length < 12}><KeyRound className="h-4 w-4" />Trazer meus lançamentos</Button>
                    </form>
                )}

                {status === 'needs-unlock' && (
                    <div className="space-y-2 border-t pt-4">
                        {!confirmRestart ? (
                            <>
                                <p className="text-muted-foreground">Perdeu o código e nenhum aparelho seu está com a cópia ligada?</p>
                                <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => setConfirmRestart(true)}>Recomeçar a cópia</Button>
                            </>
                        ) : (
                            <>
                                <p>
                                    <strong>A cópia antiga será apagada da conta e não dá para abrir de novo.</strong> Uma cópia nova sobe com os
                                    lançamentos que estão <strong>neste aparelho</strong>, com um código novo. Espaços divididos que você criou
                                    vão precisar de convite novo.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Button type="button" variant="destructive" size="sm" disabled={busy} onClick={() => run(async () => {
                                        setRecoveryCode(await restartVault(userId))
                                        setConfirmRestart(false)
                                    })}>Apagar a cópia antiga e recomeçar</Button>
                                    <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={() => setConfirmRestart(false)}>Cancelar</Button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {status === 'active' && (
                    <>
                        <p>
                            {sync.state === 'syncing' && 'Copiando…'}
                            {sync.state === 'ok' && `Cópia em dia${sync.lastSyncAt ? ` (${formatTime(sync.lastSyncAt)})` : ''}.`}
                            {sync.state === 'offline' && 'Sem internet: a cópia sobe quando o sinal voltar.'}
                            {sync.state === 'error' && `A cópia não subiu agora: ${sync.message}`}
                            {(sync.state === 'idle' || sync.state === 'locked') && 'Cópia automática ligada neste aparelho.'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" disabled={busy} onClick={() => run(async () => {
                                setSyncStatus({ state: 'syncing' })
                                await syncNow(userId)
                                setSyncStatus({ state: 'ok', lastSyncAt: new Date().toISOString(), message: null })
                            })}>
                                <RefreshCw className="h-4 w-4" />Copiar agora
                            </Button>
                            <Button variant="outline" size="sm" disabled={busy} onClick={() => run(async () => setDeviceCode(await createDeviceCode(userId)))}>
                                <Smartphone className="h-4 w-4" />Ligar outro aparelho
                            </Button>
                            <Button variant="outline" size="sm" disabled={busy} onClick={() => run(async () => setRecoveryCode(await renewRecoveryCode(userId)))}>
                                <KeyRound className="h-4 w-4" />Trocar o código de recuperação
                            </Button>
                        </div>
                        {deviceCode && (
                            <CodeBox code={deviceCode} title="Código para o outro aparelho">
                                <p className="text-sm text-muted-foreground">
                                    No outro aparelho, entre na mesma conta, abra "Minha conta" e digite este código. Ele vale por 15 minutos e
                                    só funciona uma vez. Não mande para ninguém.
                                </p>
                                <Button type="button" variant="ghost" size="sm" onClick={() => setDeviceCode(null)}>Fechar</Button>
                            </CodeBox>
                        )}
                        <TrustedPeople userId={userId} />
                        <Button variant="ghost" size="sm" disabled={busy} onClick={() => run(async () => {
                            await disconnectDevice()
                            toast.success('Cópia desligada neste aparelho. Os lançamentos continuam aqui e a cópia continua na conta.')
                            refresh()
                        })}>
                            Desligar neste aparelho
                        </Button>
                    </>
                )}
                {status_}
            </CardContent>
        </Card>
    )
}

export default VaultCard
