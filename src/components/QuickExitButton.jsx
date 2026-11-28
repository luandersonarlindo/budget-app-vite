import { useEffect, useState } from 'react'
import { LogOut } from 'lucide-react'
import { Button } from './ui/button'
import { quickExit, quickExitEnabled } from '../utils/pin'

export const PIN_SETTINGS_EVENT = 'budget-pin-settings'

// "Sair rápido" (RF-36): aparece no topo quando o PIN está ligado ou a pessoa pediu o botão.
function QuickExitButton() {
    const [visible, setVisible] = useState(quickExitEnabled)

    useEffect(() => {
        const update = () => setVisible(quickExitEnabled())
        window.addEventListener(PIN_SETTINGS_EVENT, update)
        return () => window.removeEventListener(PIN_SETTINGS_EVENT, update)
    }, [])

    if (!visible) return null
    return (
        <Button variant="outline" size="sm" onClick={quickExit}>
            <LogOut className="h-4 w-4" />
            Sair rápido
        </Button>
    )
}

export default QuickExitButton
