import { useCallback, useEffect, useState } from 'react'
import { CloudUpload, Copy, Download, KeyRound, Lock, RefreshCw, Smartphone } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import {
    createDeviceCode, disconnectDevice, renewRecoveryCode, setupVault, syncNow, unlockVault, vaultStatus
} from '../../utils/sync'
import { setSyncStatus, useSyncStatus } from '../../utils/syncStatus'
import { deliverFile } from '../../utils/fileDelivery'

// "Cópia automática na conta" (etapa 5): ligar, destravar num aparelho novo, ligar outro aparelho.
function formatTime(iso) {
    if (!iso) return null
    const date = new Date(iso)
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

function CodeBox({ code, title, children, onDone, doneLabel = 'Guardei o código' }) {
    const [copied, setCopied] = useState(false)
    const [saved, setSaved] = useState(false)
    return (
        <div className="space-y-3 rounded-lg border-2 border-primary p-4">
            <p className="font-medium">{title}</p>
            <p className="select-all text-center font-mono text-xl font-semibold tracking-wider" aria-label={`Código: ${code.split('').join(' ')}`}>
                {/* Quebra só entre os grupos, nunca no meio de um. */}
                {code.split('-').map((part, index) => (
                    <span key={index} className="inline-block whitespace-nowrap">{index > 0 && '-'}{part}</span>
                ))}
            </p>
            {children}
            <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={async () => {
                    try {
                        await navigator.clipboard.writeText(code)
                        setCopied(true)
                    } catch {
                        setCopied(false)
                    }
                }}>
                    <Copy className="h-4 w-4" />{copied ? 'Copiado' : 'Copiar'}
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => deliverFile(
                    new File([`Código de recuperação do Budget App\n\n${code}\n\nGuarde num lugar seguro. Sem ele (e sem um aparelho já ligado), a cópia na conta não abre.\nO Budget App nunca pede este código por telefone ou WhatsApp.\n`], 'budget-app-codigo-de-recuperacao.txt', { type: 'text/plain' }),
                    { title: 'Código de recuperação do Budget App' }
                )}>
                    <Download className="h-4 w-4" />Salvar em arquivo
                </Button>
            </div>
            {onDone && (
                <>
                    <div className="flex items-start gap-2">
                        <Checkbox id="code-saved" checked={saved} onCheckedChange={(value) => setSaved(value === true)} />
                        <Label htmlFor="code-saved">{doneLabel}</Label>
                    </div>
                    <Button type="button" disabled={!saved} onClick={onDone}>Pronto</Button>
                </>
            )}
        </div>
    )
}

function VaultCard({ userId }) {
    const sync = useSyncStatus()
    const [status, setStatus] = useState('loading')
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState(null)
    const [recoveryCode, setRecoveryCode] = useState(null)
    const [deviceCode, setDeviceCode] = useState(null)
    const [code, setCode] = useState('')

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
        } catch (error) {
            setMessage({ ok: false, text: error?.message || 'Não deu certo agora. Tente de novo.' })
        } finally {
            setBusy(false)
        }
    }

    const status_ = message && (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {message.text}
        </p>
    )

    const header = (
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><CloudUpload className="h-5 w-5" />Cópia automática na conta</CardTitle>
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
                            Guarde este código num lugar seguro: papel, foto ou arquivo no seu Drive. Ele é o único jeito de abrir a cópia
                            se você perder todos os aparelhos. <strong>Nós não temos como recuperar.</strong> Ele aparece só agora.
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
                            await unlockVault(userId, code)
                            setCode('')
                            setMessage({ ok: true, text: 'Pronto: a cópia da conta chegou neste aparelho.' })
                            refresh()
                        })
                    }}>
                        <p>Sua conta já tem uma cópia. Para trazer para este aparelho, digite o <strong>código de recuperação</strong> ou o código mostrado em outro aparelho já ligado.</p>
                        <div>
                            <Label className="mb-2" htmlFor="vault-code">Código</Label>
                            <Input id="vault-code" autoComplete="off" autoCapitalize="characters" spellCheck={false} className="font-mono uppercase" value={code} onChange={(event) => setCode(event.target.value)} placeholder="XXXX-XXXX-…" />
                        </div>
                        <Button type="submit" disabled={busy || code.trim().length < 12}><KeyRound className="h-4 w-4" />Destravar</Button>
                    </form>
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
                        <Button variant="ghost" size="sm" disabled={busy} onClick={() => run(async () => {
                            await disconnectDevice()
                            setMessage({ ok: true, text: 'Cópia desligada neste aparelho. Os lançamentos continuam aqui e a cópia continua na conta.' })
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
