import { useEffect, useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { Button } from './ui/button'
import { getBackupReminder, saveBackup, snoozeBackupReminder } from '../utils/backup'

const HIDDEN = { visible: false, days: null }

function BackupBanner() {
    const [{ visible, days }, setReminder] = useState(() => getBackupReminder())
    const [error, setError] = useState(null)

    // Reavalia quando a pessoa volta para a aba (pode ter lançado dados em outra visita).
    useEffect(() => {
        const recheck = () => {
            if (document.visibilityState === 'visible') setReminder(getBackupReminder())
        }
        document.addEventListener('visibilitychange', recheck)
        return () => document.removeEventListener('visibilitychange', recheck)
    }, [])

    if (!visible) return null

    return (
        <div className="mx-4 mt-4 flex flex-col gap-3 rounded-md border border-yellow-500/50 bg-yellow-500/10 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600 dark:text-yellow-400" />
                <p>
                    {days === null
                        ? 'Você ainda não salvou uma cópia dos seus dados.'
                        : `Sua última cópia foi há ${days} dias.`}{' '}
                    Eles ficam só neste aparelho: se limpar o navegador ou trocar de celular, somem.
                    {error && <span className="block text-red-600 dark:text-red-400">{error}</span>}
                </p>
            </div>
            <div className="flex shrink-0 gap-2">
                <Button
                    size="sm"
                    onClick={async () => {
                        try {
                            if (await saveBackup()) setReminder(HIDDEN)
                        } catch {
                            setError('Não foi possível salvar a cópia. Tente de novo.')
                        }
                    }}
                >
                    Salvar cópia agora
                </Button>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                        snoozeBackupReminder()
                        setReminder(HIDDEN)
                    }}
                >
                    Depois
                </Button>
            </div>
        </div>
    )
}

export default BackupBanner
