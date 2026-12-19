import { useEffect, useState } from 'react'
import { authClient } from '../../utils/authClient'
import { cachedSession, gateDecision, rememberSession } from '../../utils/sessionCache'
import { navigate } from '../../utils/route'
import SyncRunner from './SyncRunner'
import OtherAccountScreen from './OtherAccountScreen'
import { adoptDevice, claimDevice, dataOwner, dataOwnerEmail, sameEmail, wipeLocalData } from '../../utils/sync'
import { hasUserData } from '../../utils/backup'
import { leaveDemo } from '../../utils/demo'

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

    const [, setOwnerChecked] = useState(0)
    const userId = session?.user?.id || cached?.id
    const email = session?.user?.email || cached?.email
    const owner = dataOwner()
    // Mesmo e-mail, ID diferente (conta recriada): é a mesma pessoa, o useEffect abaixo passa o dono para o ID novo.
    const sameperson = sameEmail(dataOwnerEmail(), email)
    // Lançamentos deste aparelho são de outra conta e existem: não mostra (celular compartilhado).
    const otherAccount = Boolean(userId && owner && owner !== userId && hasUserData() && !sameperson)

    useEffect(() => {
        if (session?.user) rememberSession(session.user)
    }, [session])

    // Primeira conta que entra no aparelho fica dona dos lançamentos daqui.
    // Aparelho vazio que era de outra conta: limpa a chave dela e passa para a conta nova.
    useEffect(() => {
        if (!userId) return
        leaveDemo()
        const current = dataOwner()
        if (!current) claimDevice(userId, email)
        else if (current !== userId && sameEmail(dataOwnerEmail(), email)) {
            adoptDevice(userId, email)
            Promise.resolve().then(() => setOwnerChecked((n) => n + 1))
        } else if (current !== userId && !hasUserData()) {
            wipeLocalData().then(() => {
                claimDevice(userId, email)
                setOwnerChecked((n) => n + 1)
            })
        }
    }, [userId, email])

    useEffect(() => {
        if (decision === 'login') navigate('/entrar', { replace: true })
    }, [decision])

    if ((decision === 'app' || decision === 'offline') && otherAccount && session?.user) {
        return <OtherAccountScreen user={session.user} onResolved={() => setOwnerChecked((n) => n + 1)} />
    }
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
