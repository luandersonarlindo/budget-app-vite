import { useEffect, useState } from 'react'
import PageHeader from './patterns/PageHeader'
import { CheckCircle2, LogIn, UserRound } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { authClient, authErrorMessage } from '../utils/authClient'
import { navigate } from '../utils/route'
import VaultCard from './auth/VaultCard'
import SharingCard from './sharing/SharingCard'
import { sharingVisible, useSpaces } from '../utils/spaces'
import { useLabs } from '../utils/features'
import NameEditor from './auth/NameEditor'
import { AccountDataCard, DevicesCard, SignOutButtons } from './auth/AccountSections'
import { CONTROLLER } from '../utils/company'
import { href } from '../utils/route'

// "Minha conta" dentro do app. Entrar e criar conta ficam na tela /entrar (LoginPage).
function AccountPage({ link, onLinkHandled }) {
    const { data: session, isPending, refetch } = authClient.useSession()
    const { list: spaceList } = useSpaces()
    const labs = useLabs()
    const [vaultTick, setVaultTick] = useState(0)
    const showSharing = labs || sharingVisible(spaceList)
    const [message, setMessage] = useState(() => {
        if (link?.verified) return { ok: true, text: 'E-mail confirmado. Sua conta está pronta.' }
        if (link?.error) return { ok: false, text: authErrorMessage({ code: link.error }) }
        return null
    })

    useEffect(() => {
        onLinkHandled?.()
    }, [onLinkHandled])

    // O aviso do link (e-mail confirmado) não fica para sempre na tela.
    useEffect(() => {
        if (!message) return undefined
        const timer = setTimeout(() => setMessage(null), 8000)
        return () => clearTimeout(timer)
    }, [message])

    const status = message && (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-success' : 'text-destructive'}`}>
            {message.text}
        </p>
    )

    if (isPending) return <p className="text-sm text-muted-foreground">Carregando…</p>

    if (!session?.user) {
        return (
            <div className="mx-auto max-w-md space-y-4">
                <PageHeader title="Minha conta" />
                <Card>
                    <CardHeader>
                        <CardTitle>Entre na sua conta</CardTitle>
                        <CardDescription>
                            Para usar o app, entre com e-mail e senha. Seus lançamentos ficam neste aparelho.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {status}
                        <Button className="w-full" onClick={() => navigate('/entrar')}>
                            <LogIn className="h-4 w-4" />
                            Entrar ou criar conta
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-md space-y-4">
            <PageHeader title="Minha conta" description="Login, cópia automática, aparelhos e seus dados." />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-start gap-2"><UserRound className="mt-0.5 h-5 w-5 shrink-0" />{session.user.name}</CardTitle>
                    <CardDescription>{session.user.email}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    {status}
                    <p className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        Você entrou na sua conta.
                    </p>
                    <p className="text-muted-foreground">
                        Sem internet, o app abre normalmente para quem já entrou neste aparelho.
                    </p>
                    <NameEditor name={session.user.name} onSaved={() => refetch()} />
                    <SignOutButtons />
                </CardContent>
            </Card>
            {showSharing && <SharingCard userId={session.user.id} userName={session.user.name} refreshKey={vaultTick} />}
            <VaultCard userId={session.user.id} onChange={() => setVaultTick((n) => n + 1)} />
            <DevicesCard currentToken={session.session?.token} />
            <AccountDataCard email={session.user.email} />
            <Card>
                <CardHeader>
                    <CardTitle>Responsável pelos seus dados</CardTitle>
                    <CardDescription>{CONTROLLER.name} · {CONTROLLER.role}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>Dúvida, correção ou pedido sobre seus dados (resposta em até 15 dias):</p>
                    <p><a className="inline-block py-2 underline [overflow-wrap:anywhere]" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a></p>
                    <p className="flex flex-wrap gap-x-4">
                        <a className="inline-block py-2 underline" href={href('/privacidade')} target="_blank" rel="noreferrer">Política de Privacidade</a>
                        <a className="inline-block py-2 underline" href={href('/termos')} target="_blank" rel="noreferrer">Termos de Uso</a>
                        <a className="inline-block py-2 underline" href={href('/quem-responde')} target="_blank" rel="noreferrer">Quem responde pelo app</a>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}

export default AccountPage
