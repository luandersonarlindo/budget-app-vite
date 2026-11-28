import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { Button } from './ui/button'
import { canInstall, isStandalone, onInstallAvailability, promptInstall } from '../utils/pwa'

const DISMISS_KEY = 'installNoticeDismissed'

function wasDismissed() {
    try {
        return localStorage.getItem(DISMISS_KEY) === '1'
    } catch {
        return false
    }
}

// Android e computador (RNF-01). No iPhone quem explica é o IosInstallBanner,
// porque o Safari não tem botão de instalar.
function InstallBanner() {
    const [available, setAvailable] = useState(canInstall)
    const [dismissed, setDismissed] = useState(wasDismissed)

    useEffect(() => onInstallAvailability(setAvailable), [])

    if (!available || dismissed || isStandalone()) return null

    function dismiss() {
        try {
            localStorage.setItem(DISMISS_KEY, '1')
        } catch {
            // sem armazenamento: some só nesta visita
        }
        setDismissed(true)
    }

    return (
        <div role="note" className="mx-4 mt-4 flex flex-col gap-3 rounded-md border border-emerald-600/50 bg-emerald-600/10 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
                <Download className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <div className="space-y-1">
                    <p className="font-medium">Coloque o Budget App na tela inicial.</p>
                    <p>Ele abre como um aplicativo, funciona sem internet e pode avisar das contas.</p>
                </div>
            </div>
            <div className="flex shrink-0 gap-2">
                <Button size="sm" onClick={async () => { if (await promptInstall()) dismiss() }}>
                    Instalar
                </Button>
                <Button size="sm" variant="ghost" onClick={dismiss}>
                    Agora não
                </Button>
            </div>
        </div>
    )
}

export default InstallBanner
