import { useEffect } from 'react'
import { syncNow } from '../../utils/sync'
import { sharingVisible, syncSpaces } from '../../utils/spaces'
import { setSyncStatus } from '../../utils/syncStatus'

const EVERY_MS = 20000

// Roda a cópia automática em segundo plano: ao abrir, a cada 20 s com a tela visível,
// ao voltar para o site, ao voltar a internet e ao sair (para não perder o último lançamento).
function SyncRunner({ userId }) {
    useEffect(() => {
        if (!userId) return undefined
        let stopped = false

        async function tick() {
            if (stopped) return
            if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                setSyncStatus({ state: 'offline', message: null })
                return
            }
            setSyncStatus({ state: 'syncing' })
            try {
                const { result } = await syncNow(userId)
                if (result === 'locked') setSyncStatus({ state: 'locked', message: null })
                else if (result === 'other-account') setSyncStatus({ state: 'other-account', message: null })
                else setSyncStatus({ state: 'ok', lastSyncAt: new Date().toISOString(), message: null })
            } catch (error) {
                setSyncStatus({ state: 'error', message: error?.message || 'Não deu para copiar agora.' })
            }
            // A parte dividida (casa, negócio, caixa) depois da cópia; um erro aqui não muda o aviso da cópia.
            try {
                if (sharingVisible()) await syncSpaces(userId)
            } catch (error) {
                console.warn('[dividir]', error?.message)
            }
        }

        tick()
        const timer = setInterval(() => { if (document.visibilityState === 'visible') tick() }, EVERY_MS)
        const onVisibility = () => tick()
        window.addEventListener('online', tick)
        document.addEventListener('visibilitychange', onVisibility)
        return () => {
            stopped = true
            clearInterval(timer)
            window.removeEventListener('online', tick)
            document.removeEventListener('visibilitychange', onVisibility)
        }
    }, [userId])

    return null
}

export default SyncRunner
