import { useEffect, useState } from 'react'
import { CheckCircle2, LogIn, LogOut, UserRound } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { authClient, authErrorMessage } from '../utils/authClient'
import { navigate } from '../utils/route'
import { forgetSession } from '../utils/sessionCache'

// "Minha conta" dentro do app. Entrar e criar conta ficam na tela /entrar (LoginPage).
function AccountPage({ link, onLinkHandled }) {
    const { data: session, isPending, refetch } = authClient.useSession()
    const [message] = useState(() => {
        if (link?.verified) return { ok: true, text: 'E-mail confirmado. Sua conta está pronta.' }
        if (link?.error) return { ok: false, text: authErrorMessage({ code: link.error }) }
        return null
    })

    useEffect(() => {
        onLinkHandled?.()
    }, [onLinkHandled])

    const status = message && (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {message.text}
        </p>
    )

    if (isPending) return <p className="text-sm text-muted-foreground">Carregando…</p>

    if (!session?.user) {
        return (
            <div className="mx-auto max-w-md space-y-4">
                <h1 className="text-2xl font-semibold">Minha conta</h1>
                <Card>
                    <CardHeader>
                        <CardTitle>Entre na sua conta</CardTitle>
                        <CardDescription>
                            Para usar o app, entre com o Google ou com e-mail e senha. Seus lançamentos ficam neste aparelho.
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
            <h1 className="text-2xl font-semibold">Minha conta</h1>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><UserRound className="h-5 w-5" />{session.user.name}</CardTitle>
                    <CardDescription>{session.user.email}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    {status}
                    <p className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        Você entrou na sua conta.
                    </p>
                    <p className="text-muted-foreground">
                        Seus lançamentos continuam só neste aparelho por enquanto. A cópia automática, criptografada no aparelho
                        antes de subir, chega na próxima versão. Sem internet, o app abre normalmente para quem já entrou aqui.
                    </p>
                    <Button variant="outline" onClick={async () => { await authClient.signOut(); forgetSession(); refetch(); navigate('/') }}>
                        <LogOut className="h-4 w-4" />
                        Sair da conta
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

export default AccountPage
