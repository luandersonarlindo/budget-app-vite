import { useState } from 'react'
import { Share, Smartphone } from 'lucide-react'
import { Button } from './ui/button'

const DISMISS_KEY = 'iosNoticeDismissed'

// iPhone e iPad (o iPad novo se apresenta como Mac, mas tem tela de toque).
function isIOS() {
    const ua = navigator.userAgent || ''
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

function isStandalone() {
    return navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches
}

function wasDismissed() {
    try {
        return localStorage.getItem(DISMISS_KEY) === '1'
    } catch {
        return false
    }
}

// No Safari do iPhone, sites que ficam 7 dias sem abrir podem ter os dados apagados.
// Aberto pela Tela de Início, isso não acontece (RF-33; Camila perdeu tudo na simulação 7).
function IosInstallBanner() {
    const [visible, setVisible] = useState(() => isIOS() && !isStandalone() && !wasDismissed())
    if (!visible) return null

    return (
        <div role="note" className="mx-4 mt-4 flex flex-col gap-3 rounded-md border border-sky-600/50 bg-sky-600/10 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" />
                <div className="space-y-1">
                    <p className="font-medium">No iPhone, o Safari pode apagar seus dados se você ficar 7 dias sem abrir o site.</p>
                    <p>
                        Para evitar: toque em <Share className="inline h-4 w-4" aria-label="Compartilhar" /> Compartilhar,
                        depois em <strong>Adicionar à Tela de Início</strong>, e abra o site sempre pelo ícone.
                    </p>
                </div>
            </div>
            <Button
                size="sm"
                variant="ghost"
                className="shrink-0"
                onClick={() => {
                    try {
                        localStorage.setItem(DISMISS_KEY, '1')
                    } catch {
                        // sem armazenamento: some só nesta visita
                    }
                    setVisible(false)
                }}
            >
                Entendi
            </Button>
        </div>
    )
}

export default IosInstallBanner
