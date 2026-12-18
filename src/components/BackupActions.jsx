import { useRef, useState } from 'react'
import { Download, Lock, Upload } from 'lucide-react'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { canEncrypt, decryptText, isEncryptedBackup } from '../utils/backupCrypto'
import ConfirmDialog from './ui/confirm-dialog'
import { getLastBackupDate, mergeBackup, parseBackup, restoreBackup, saveBackup } from '../utils/backup'

const MERGE_SUMMARY_KEY = 'lastMergeSummary'

function BackupActions() {
    const fileInput = useRef(null)
    const [pending, setPending] = useState(null)
    const [message, setMessage] = useState(() => {
        try {
            const summary = sessionStorage.getItem(MERGE_SUMMARY_KEY)
            sessionStorage.removeItem(MERGE_SUMMARY_KEY)
            return summary ? { ok: true, text: `Cópia juntada. ${summary}` } : null
        } catch {
            return null
        }
    })
    const [lastBackup, setLastBackup] = useState(() => getLastBackupDate())
    const [protect, setProtect] = useState(false)
    const [password, setPassword] = useState('')
    const [locked, setLocked] = useState(null) // texto do arquivo com senha, esperando a senha
    const [unlockPassword, setUnlockPassword] = useState('')
    const encryption = canEncrypt()

    async function unlock() {
        setMessage(null)
        try {
            setPending(parseBackup(await decryptText(locked, unlockPassword)))
            setLocked(null)
            setUnlockPassword('')
        } catch (error) {
            setMessage({ ok: false, text: error.message })
        }
    }

    return (
        <div className="space-y-2">
            {encryption && (
                <div className="space-y-2">
                    <div className="flex items-start gap-2">
                        <Checkbox id="backup-protect" checked={protect} onCheckedChange={(value) => setProtect(value === true)} />
                        <div className="grid gap-1">
                            <Label htmlFor="backup-protect" className="-my-2 py-2">Proteger a cópia com senha</Label>
                            <p className="text-sm text-muted-foreground text-pretty">
                                Quem pegar o arquivo não consegue ver nada. Se você esquecer a senha, ninguém consegue abrir, nem nós.
                            </p>
                        </div>
                    </div>
                    {protect && (
                        <div className="max-w-xs">
                            <Label className="mb-2" htmlFor="backup-password">Senha da cópia</Label>
                            <Input id="backup-password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
                            <p className="mt-1 text-sm text-muted-foreground text-pretty">Pelo menos 6 letras ou números.</p>
                        </div>
                    )}
                </div>
            )}

            <div className="flex flex-wrap gap-2">
                <Button
                    onClick={async () => {
                        setMessage(null)
                        if (protect && password.length < 6) {
                            setMessage({ ok: false, text: 'A senha precisa ter pelo menos 6 letras ou números.' })
                            return
                        }
                        try {
                            const result = await saveBackup({ password: protect ? password : undefined })
                            if (result) {
                                setLastBackup(getLastBackupDate())
                                const where = result === 'downloaded' ? ' O arquivo foi para a pasta Downloads (Transferências) do aparelho.' : ''
                                setMessage({
                                    ok: true,
                                    text: protect
                                        ? `Cópia com senha salva.${where} Sem a senha ela não abre: anote a senha num lugar seguro.`
                                        : `Cópia salva.${where} Guarde o arquivo num lugar seguro.`
                                })
                            }
                        } catch (error) {
                            setMessage({ ok: false, text: `Não foi possível salvar a cópia. Tente de novo.${error?.name ? ` (detalhe: ${error.name})` : ''}` })
                        }
                    }}
                >
                    <Download className="h-4 w-4" />
                    Salvar cópia de tudo
                </Button>
                <Button variant="outline" onClick={() => fileInput.current?.click()}>
                    <Upload className="h-4 w-4" />
                    Restaurar cópia
                </Button>
                <input
                    ref={fileInput}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={async (event) => {
                        const file = event.target.files?.[0]
                        event.target.value = ''
                        if (!file) return
                        setMessage(null)
                        try {
                            const text = await file.text()
                            if (isEncryptedBackup(text)) {
                                if (!encryption) throw new Error('Esta cópia tem senha. Abra o site pelo endereço seguro (https) para usar a senha.')
                                setLocked(text)
                                return
                            }
                            setPending(parseBackup(text))
                        } catch (error) {
                            setMessage({ ok: false, text: error.message })
                        }
                    }}
                />
            </div>

            {locked && (
                <form
                    className="space-y-2 rounded-md border p-3"
                    onSubmit={(event) => {
                        event.preventDefault()
                        unlock()
                    }}
                >
                    <p className="flex items-center gap-2 text-sm font-medium">
                        <Lock className="h-4 w-4" />
                        Esta cópia tem senha.
                    </p>
                    <div className="max-w-xs">
                        <Label className="mb-2" htmlFor="unlock-password">Senha da cópia</Label>
                        <Input id="unlock-password" type="password" autoComplete="current-password" autoFocus value={unlockPassword} onChange={(event) => setUnlockPassword(event.target.value)} />
                    </div>
                    <div className="flex gap-2">
                        <Button type="submit" size="sm">Abrir a cópia</Button>
                        <Button type="button" size="sm" variant="ghost" onClick={() => { setLocked(null); setUnlockPassword('') }}>Cancelar</Button>
                    </div>
                </form>
            )}

            <p className="text-sm text-muted-foreground text-pretty">
                {lastBackup
                    ? `Última cópia: ${lastBackup.toLocaleDateString('pt-BR')}.`
                    : 'Você ainda não salvou nenhuma cópia.'}
            </p>
            {message && (
                <p className={`text-sm ${message.ok ? 'text-success' : 'text-destructive'}`}>
                    {message.text}
                </p>
            )}

            {pending && (
                <ConfirmDialog
                    open={true}
                    title="Restaurar cópia"
                    description={pending.partial
                        ? 'Esta é uma cópia antiga, só dos meses ou só do negócio. Ela vai ser juntada com o que você já tem: nada daqui é apagado.'
                        : `Cópia de ${new Date(pending.createdAt).toLocaleDateString('pt-BR')}. "Juntar" acrescenta o que falta aqui e mantém o que você já lançou (bom para juntar o celular de duas pessoas). "Trocar tudo" apaga os dados deste aparelho e põe os da cópia no lugar.`}
                    confirmLabel="Juntar com o que já tenho"
                    destructive={false}
                    extraAction={pending.partial ? undefined : {
                        label: 'Trocar tudo pela cópia',
                        onClick: () => {
                            restoreBackup(pending)
                            window.location.reload()
                        }
                    }}
                    onCancel={() => setPending(null)}
                    onConfirm={() => {
                        const summary = mergeBackup(pending)
                        try {
                            sessionStorage.setItem(MERGE_SUMMARY_KEY, summary.join(' '))
                        } catch {
                            // sem armazenamento: recarrega sem o resumo
                        }
                        window.location.reload()
                    }}
                />
            )}
        </div>
    )
}

export default BackupActions
