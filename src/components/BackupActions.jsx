import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { Button } from './ui/button'
import ConfirmDialog from './ui/confirm-dialog'
import { getLastBackupDate, parseBackup, restoreBackup, saveBackup } from '../utils/backup'

function BackupActions() {
    const fileInput = useRef(null)
    const [pending, setPending] = useState(null)
    const [message, setMessage] = useState(null)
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
                <p className={`text-sm ${message.ok ? 'text-emerald-600' : 'text-red-600 dark:text-red-400'}`}>
                    {message.text}
                </p>
            )}

            {pending && (
                <ConfirmDialog
                    open={true}
                    title="Restaurar cópia"
                    description={`Isso troca TODOS os dados deste aparelho pelos da cópia de ${new Date(pending.createdAt).toLocaleDateString('pt-BR')}. O que você lançou depois disso será perdido.`}
                    confirmLabel="Restaurar"
                    onCancel={() => setPending(null)}
                    onConfirm={() => {
                        restoreBackup(pending)
                        window.location.reload()
                    }}
                />
            )}
        </div>
    )
}

export default BackupActions
