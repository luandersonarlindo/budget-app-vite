import { useEffect } from 'react'
import { authClient } from '../../utils/authClient'
import { cachedSession, gateDecision, rememberSession } from '../../utils/sessionCache'
import { navigate } from '../../utils/route'
import SyncRunner from './SyncRunner'

// /dashboard exige login. Sem internet, abre para quem já entrou neste aparelho (sessionCache).
// Quem não entrou vai para /entrar. Os dados continuam no aparelho (a cópia na conta é a etapa 5).
function AuthGate({ children }) {
    const { data: session, isPending, error } = authClient.useSession()
    const cached = cachedSession()
    const decision = gateDecision({
        isPending,
        user: session?.user,
        error,
        online: typeof navigator === 'undefined' ? true : navigator.onLine,
        cached
    })

    useEffect(() => {
        if (session?.user) rememberSession(session.user)
    }, [session])

    useEffect(() => {
        if (decision === 'login') navigate('/entrar', { replace: true })
    }, [decision])

    if (decision === 'app' || decision === 'offline') {
        return (
            <>
                <SyncRunner userId={session?.user?.id || cached?.id} />
                {children}
            </>
        )
    }
    return (
        <div className="flex min-h-svh items-center justify-center p-4 text-sm text-muted-foreground" role="status" aria-live="polite">
            Abrindo…
        </div>
    )
}

export default AuthGate
