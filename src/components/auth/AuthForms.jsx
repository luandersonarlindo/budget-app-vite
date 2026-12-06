import { useEffect, useState } from 'react'
import { LogIn } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { authClient, authErrorMessage } from '../../utils/authClient'
import { href } from '../../utils/route'

// Formulários de acesso (etapa 4): entrar, criar conta, esqueci a senha e nova senha.
// Usados na tela /entrar (LoginPage). onSignedIn: o que fazer depois de entrar.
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
                    const { error: failure } = await authClient.signIn.social({ provider: 'google', callbackURL: href('/dashboard?conta=entrou') })
                    if (failure) setError(authErrorMessage(failure))
                }}
            >
                {label}
            </Button>
            <p className="text-xs text-muted-foreground">
                Ao continuar com o Google, você declara ter 18 anos ou mais e aceita os{' '}
                <a className="underline" href={href('/termos')} target="_blank" rel="noreferrer">Termos</a> e a{' '}
                <a className="underline" href={href('/privacidade')} target="_blank" rel="noreferrer">Privacidade</a>.
            </p>
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        </div>
    )
}

export default function AuthForms({ link, onSignedIn }) {
    const refetch = onSignedIn
    const [view, setView] = useState(() => {
        if (link?.resetToken) return 'nova-senha'
        return new URLSearchParams(window.location.search).get('modo') === 'criar' ? 'criar' : 'entrar'
    })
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
    const [code, setCode] = useState('')
    const [codeSent, setCodeSent] = useState(false)
    const resetToken = link?.resetToken || null

    useEffect(() => {
        fetch('/api/auth-config').then((res) => res.json()).then((config) => setGoogle(Boolean(config.google))).catch(() => setGoogle(false))
    }, [])

    function go(next) {
        setView(next)
        setMessage(null)
        setUnverifiedEmail(null)
        setCode('')
        setCodeSent(false)
        setPassword('')
        setPassword2('')
    }

    async function run(action) {
        setBusy(true)
        setMessage(null)
        try {
            await action()
        } catch (failure) {
            // Falha do próprio pedido (rede, resposta que não é JSON): mostra o nome para ajudar no diagnóstico.
            console.error('[entrar]', failure)
            setMessage({ ok: false, text: authErrorMessage({ code: failure?.name || 'ERRO_DE_REDE' }) })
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
        refetch?.()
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
            callbackURL: href('/dashboard?conta=confirmada')
        })
        if (error) {
            setMessage({ ok: false, text: authErrorMessage(error) })
            return
        }
        setPassword('')
        setMessage({ ok: true, text: `Mandamos um link para ${email.trim()}. Abra o e-mail e toque em "Confirmar meu e-mail" (veja também o spam). O link vale por 1 hora.` })
    })

    const resend = () => run(async () => {
        await authClient.sendVerificationEmail({ email: unverifiedEmail, callbackURL: href('/dashboard?conta=confirmada') })
        setMessage({ ok: true, text: `Mandamos um novo link para ${unverifiedEmail}.` })
    })

    const forgot = () => run(async () => {
        const { error } = await authClient.requestPasswordReset({ email: email.trim(), redirectTo: href('/entrar?tela=nova-senha') })
        if (error && error.status === 429) {
            setMessage({ ok: false, text: authErrorMessage(error) })
            return
        }
        setMessage({ ok: true, text: `Se existir uma conta com ${email.trim()}, mandamos um link para definir a senha. Ele vale por 1 hora.` })
    })

    // RF-40: código de 6 números no e-mail, sem senha. A mensagem é a mesma com ou sem conta.
    const sendCode = () => run(async () => {
        const { error } = await authClient.emailOtp.sendVerificationOtp({ email: email.trim(), type: 'sign-in' })
        if (error) return setMessage({ ok: false, text: authErrorMessage(error) })
        setCode('')
        setCodeSent(true)
        setMessage({ ok: true, text: `Se existir uma conta com ${email.trim()}, mandamos um código de 6 números. Ele vale por 10 minutos (veja também o spam).` })
    })

    const signInWithCode = () => run(async () => {
        const otp = code.replace(/\D/g, '')
        if (otp.length !== 6) return setMessage({ ok: false, text: 'O código tem 6 números.' })
        const { error } = await authClient.signIn.emailOtp({ email: email.trim(), otp })
        if (error) return setMessage({ ok: false, text: authErrorMessage(error) })
        refetch?.()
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
        <p role="status" aria-live="polite" className={`text-sm font-medium ${message.ok ? 'text-success' : 'text-destructive'}`}>
            {message.text}
        </p>
    )

    const intro = (
        <CardDescription>
            Entre com o Google, com e-mail e senha ou com um código no e-mail. Não pedimos CPF nem dados do banco.
            Com a conta, você pode ligar a cópia automática e ver o mesmo conteúdo no celular e no computador.
        </CardDescription>
    )

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl" role="heading" aria-level={1}>
                    {{ entrar: 'Entrar', codigo: 'Entrar com um código', criar: 'Criar conta', esqueci: 'Esqueci a senha', 'nova-senha': 'Definir nova senha' }[view]}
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
                            <Button type="button" variant="outline" className="w-full" onClick={() => go('codigo')}>Entrar sem senha, com um código no e-mail</Button>
                            <div className="flex flex-wrap justify-between gap-2 text-sm">
                                <Button type="button" variant="link" className="px-0" onClick={() => go('criar')}>Criar uma conta</Button>
                                <Button type="button" variant="link" className="px-0" onClick={() => go('esqueci')}>Esqueci a senha: criar outra</Button>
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
                                    <Label htmlFor="signup-accept">Tenho 18 anos ou mais e aceito os Termos e a Política de Privacidade</Label>
                                    <span className="text-xs text-muted-foreground">
                                        Ler os <a className="underline" href={href('/termos')} target="_blank" rel="noreferrer">Termos de Uso</a> e a{' '}
                                        <a className="underline" href={href('/privacidade')} target="_blank" rel="noreferrer">Política de Privacidade</a> (abrem em outra aba).
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground">Você pode baixar tudo o que a conta guarda e apagar a conta quando quiser, em "Minha conta".</p>
                            {status}
                            <Button type="submit" className="w-full" disabled={busy}>Criar conta</Button>
                            <Button type="button" variant="link" className="px-0" onClick={() => go('entrar')}>Já tenho conta: entrar</Button>
                        </form>
                    )}

                    {view === 'codigo' && (
                        <form className="space-y-3" onSubmit={submit(codeSent ? signInWithCode : sendCode)}>
                            <p className="text-sm text-muted-foreground">Sem senha: mandamos 6 números para o seu e-mail e você digita aqui.</p>
                            <Field id="code-email" label="E-mail da conta" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => { setEmail(e.target.value); setCodeSent(false) }} required />
                            {codeSent && (
                                <Field
                                    id="code-otp"
                                    label="Código de 6 números"
                                    autoComplete="one-time-code"
                                    inputMode="numeric"
                                    maxLength={7}
                                    className="text-center text-2xl tracking-[0.4em] tabular-nums"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ''))}
                                    autoFocus
                                    required
                                />
                            )}
                            {status}
                            <Button type="submit" className="w-full" disabled={busy}>{codeSent ? 'Entrar' : 'Mandar o código'}</Button>
                            {codeSent && <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={sendCode}>Mandar outro código</Button>}
                            <Button type="button" variant="link" className="px-0" onClick={() => go('entrar')}>Voltar para entrar com senha</Button>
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
                <p className="text-xs text-muted-foreground">O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp.</p>
            </CardContent>
        </Card>
    )
}
