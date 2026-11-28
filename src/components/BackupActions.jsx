import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { Button } from './ui/button'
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

    return (
        <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
                <Button
                    onClick={async () => {
                        setMessage(null)
                        try {
                            if (await saveBackup()) {
                                setLastBackup(getLastBackupDate())
                                setMessage({ ok: true, text: 'Cópia salva. Guarde o arquivo num lugar seguro.' })
                            }
                        } catch {
                            setMessage({ ok: false, text: 'Não foi possível salvar a cópia. Tente de novo.' })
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
                            setPending(parseBackup(await file.text()))
                        } catch (error) {
                            setMessage({ ok: false, text: error.message })
                        }
                    }}
                />
            </div>

            <p className="text-xs text-muted-foreground">
                {lastBackup
                    ? `Última cópia: ${lastBackup.toLocaleDateString('pt-BR')}.`
                    : 'Você ainda não salvou nenhuma cópia.'}
            </p>
            {message && (
                <p className={`text-sm ${message.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                    {message.text}
                </p>
            )}

            {pending && (
                <ConfirmDialog
                    open={true}
                    title="Restaurar cópia"
                    description={`Cópia de ${new Date(pending.createdAt).toLocaleDateString('pt-BR')}. "Juntar" acrescenta o que falta aqui e mantém o que você já lançou (bom para juntar o celular de duas pessoas). "Trocar tudo" apaga os dados deste aparelho e põe os da cópia no lugar.`}
                    confirmLabel="Juntar com o que já tenho"
                    destructive={false}
                    extraAction={{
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
