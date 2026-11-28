import { useEffect, useState } from 'react'
import { CheckCircle2, LogIn, LogOut, UserRound } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { authClient, authErrorMessage } from '../utils/authClient'

// "Minha conta" (etapa 4 de docs/plano-deploy.md): conta OPCIONAL, no modelo do Formandos.
// Google ou e-mail com senha (com confirmação do e-mail). Os lançamentos ainda não sobem para a conta:
// a cópia automática criptografada é a etapa 5.
function Field({ id, label, help, ...props }) {
    return (
        <div>
            <Label className="mb-2" htmlFor={id}>{label}</Label>
            <Input id={id} {...props} />
            {help && <p className="mt-1 text-sm text-muted-foreground">{help}</p>}
        </div>
    )
}

function GoogleButton({ label }) {
    const [error, setError] = useState(null)
    return (
        <div className="space-y-1">
            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={async () => {
                    setError(null)
                    const { error: failure } = await authClient.signIn.social({ provider: 'google', callbackURL: '/?conta=entrou' })
                    if (failure) setError(authErrorMessage(failure))
                }}
            >
                {label}
            </Button>
            <p className="text-xs text-muted-foreground">Ao continuar com o Google, você aceita os Termos e a Privacidade (em "Sobre e privacidade").</p>
            {error && <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">{error}</p>}
        </div>
    )
}

function AccountPage({ link, onLinkHandled, onOpenAbout }) {
    const { data: session, isPending, refetch } = authClient.useSession()
    const [view, setView] = useState(link?.resetToken ? 'nova-senha' : 'entrar')
    const [google, setGoogle] = useState(false)
    const [message, setMessage] = useState(() => {
        if (link?.verified) return { ok: true, text: 'E-mail confirmado. Sua conta está pronta.' }
        if (link?.error) return { ok: false, text: authErrorMessage({ code: link.error }) }
        return null
    })
    const [busy, setBusy] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [accept, setAccept] = useState(false)
    const [unverifiedEmail, setUnverifiedEmail] = useState(null)
    const resetToken = link?.resetToken || null

    useEffect(() => {
        onLinkHandled?.()
        fetch('/api/auth-config').then((res) => res.json()).then((config) => setGoogle(Boolean(config.google))).catch(() => setGoogle(false))
    }, [onLinkHandled])

    function go(next) {
        setView(next)
        setMessage(null)
        setUnverifiedEmail(null)
        setPassword('')
        setPassword2('')
    }

    async function run(action) {
        setBusy(true)
        setMessage(null)
        try {
            await action()
        } catch {
            setMessage({ ok: false, text: authErrorMessage({}) })
        } finally {
            setBusy(false)
        }
    }

    const signIn = () => run(async () => {
        const { error } = await authClient.signIn.email({ email: email.trim(), password })
        if (error) {
            setMessage({ ok: false, text: authErrorMessage(error) })
            if (error.code === 'EMAIL_NOT_VERIFIED') setUnverifiedEmail(email.trim())
            return
        }
        setPassword('')
        refetch()
    })

    const signUp = () => run(async () => {
        if (!accept) {
            setMessage({ ok: false, text: authErrorMessage({ code: 'TERMS_REQUIRED' }) })
            return
        }
        const { error } = await authClient.signUp.email({
            name: name.trim() || email.trim().split('@')[0],
            email: email.trim(),
            password,
            acceptTerms: true,
            callbackURL: '/?conta=confirmada'
        })
        if (error) {
            setMessage({ ok: false, text: authErrorMessage(error) })
            return
        }
        setPassword('')
        setMessage({ ok: true, text: `Mandamos um link para ${email.trim()}. Abra o e-mail e toque em "Confirmar meu e-mail" (veja também o spam). O link vale por 1 hora.` })
    })

    const resend = () => run(async () => {
        await authClient.sendVerificationEmail({ email: unverifiedEmail, callbackURL: '/?conta=confirmada' })
        setMessage({ ok: true, text: `Mandamos um novo link para ${unverifiedEmail}.` })
    })

    const forgot = () => run(async () => {
        const { error } = await authClient.requestPasswordReset({ email: email.trim(), redirectTo: '/?tela=nova-senha' })
        if (error && error.status === 429) {
            setMessage({ ok: false, text: authErrorMessage(error) })
            return
        }
        setMessage({ ok: true, text: `Se existir uma conta com ${email.trim()}, mandamos um link para definir a senha. Ele vale por 1 hora.` })
    })

    const newPassword = () => run(async () => {
        if (password.length < 8) return setMessage({ ok: false, text: authErrorMessage({ code: 'PASSWORD_TOO_SHORT' }) })
        if (password !== password2) return setMessage({ ok: false, text: 'As duas senhas não são iguais.' })
        const { error } = await authClient.resetPassword({ newPassword: password, token: resetToken })
        if (error) return setMessage({ ok: false, text: authErrorMessage(error) })
        go('entrar')
        setMessage({ ok: true, text: 'Senha definida. Agora é só entrar.' })
    })

    const submit = (handler) => (event) => {
        event.preventDefault()
        handler()
    }

    const status = message && (
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {message.text}
        </p>
    )

    const intro = (
        <CardDescription>
            A conta é opcional. Sem ela, tudo continua funcionando e fica só neste aparelho.
            Com ela, em breve: cópia automática e o mesmo conteúdo no celular e no computador.
        </CardDescription>
    )

    if (isPending) {
        return <p className="text-sm text-muted-foreground">Carregando…</p>
    }

    if (session?.user) {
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
                            antes de subir, chega na próxima versão.
                        </p>
                        <Button variant="outline" onClick={async () => { await authClient.signOut(); refetch(); setMessage(null) }}>
                            <LogOut className="h-4 w-4" />
                            Sair da conta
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
                    <CardTitle>
                        {{ entrar: 'Entrar', criar: 'Criar conta', esqueci: 'Esqueci a senha', 'nova-senha': 'Definir nova senha' }[view]}
                    </CardTitle>
                    {intro}
                </CardHeader>
                <CardContent className="space-y-4">
                    {typeof navigator !== 'undefined' && navigator.onLine === false && (
                        <p className="rounded-md border p-2 text-sm">Sem internet agora. Para entrar ou criar a conta, conecte-se. O resto do app funciona normalmente.</p>
                    )}

                    {view === 'entrar' && (
                        <form className="space-y-3" onSubmit={submit(signIn)}>
                            {google && <GoogleButton label="Entrar com o Google" />}
                            <Field id="login-email" label="E-mail" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <Field id="login-password" label="Senha" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            {status}
                            {unverifiedEmail && (
                                <Button type="button" variant="outline" disabled={busy} onClick={resend}>Mandar o link de confirmação de novo</Button>
                            )}
                            <Button type="submit" className="w-full" disabled={busy}><LogIn className="h-4 w-4" />Entrar</Button>
                            <div className="flex flex-wrap justify-between gap-2 text-sm">
                                <Button type="button" variant="link" className="px-0" onClick={() => go('criar')}>Criar uma conta</Button>
                                <Button type="button" variant="link" className="px-0" onClick={() => go('esqueci')}>Esqueci a senha</Button>
                            </div>
                        </form>
                    )}

                    {view === 'criar' && (
                        <form className="space-y-3" onSubmit={submit(signUp)}>
                            {google && <GoogleButton label="Criar com o Google" />}
                            <Field id="signup-name" label="Seu nome" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} help="Como quer ser chamado nos e-mails." />
                            <Field id="signup-email" label="E-mail" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <Field id="signup-password" label="Senha" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} help="Pelo menos 8 letras ou números." required />
                            <div className="flex items-start gap-2">
                                <Checkbox id="signup-accept" checked={accept} onCheckedChange={(value) => setAccept(value === true)} />
                                <div className="grid gap-1">
                                    <Label htmlFor="signup-accept">Li e aceito os Termos e a Privacidade</Label>
                                    <Button type="button" variant="link" className="h-auto justify-start px-0 text-xs" onClick={onOpenAbout}>Ler em "Sobre e privacidade"</Button>
                                </div>
                            </div>
                            {status}
                            <Button type="submit" className="w-full" disabled={busy}>Criar conta</Button>
                            <Button type="button" variant="link" className="px-0" onClick={() => go('entrar')}>Já tenho conta: entrar</Button>
                        </form>
                    )}

                    {view === 'esqueci' && (
                        <form className="space-y-3" onSubmit={submit(forgot)}>
                            <p className="text-sm text-muted-foreground">Mandamos um link para o seu e-mail. Ele também serve para quem entrou com o Google e quer ter uma senha.</p>
                            <Field id="forgot-email" label="E-mail da conta" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            {status}
                            <Button type="submit" className="w-full" disabled={busy}>Mandar o link</Button>
                            <Button type="button" variant="link" className="px-0" onClick={() => go('entrar')}>Voltar para entrar</Button>
                        </form>
                    )}

                    {view === 'nova-senha' && (
                        <form className="space-y-3" onSubmit={submit(newPassword)}>
                            {!resetToken && <p className="text-sm">Abra o link do e-mail para definir a senha.</p>}
                            <Field id="reset-password" label="Nova senha" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} help="Pelo menos 8 letras ou números." required />
                            <Field id="reset-password2" label="Repita a nova senha" type="password" autoComplete="new-password" value={password2} onChange={(e) => setPassword2(e.target.value)} required />
                            {status}
                            <Button type="submit" className="w-full" disabled={busy || !resetToken}>Salvar a nova senha</Button>
                        </form>
                    )}
                </CardContent>
            </Card>
            <p className="text-xs text-muted-foreground">
                O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp.
            </p>
        </div>
    )
}

export default AccountPage
