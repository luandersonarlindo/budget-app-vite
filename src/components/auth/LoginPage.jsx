import { useEffect, useState } from 'react'
import { ArrowLeft, CloudUpload, Lock, Smartphone, WifiOff } from 'lucide-react'
import AuthForms from './AuthForms'
import ThemeToggle from '../ThemeToggle'
import { authClient, clearAuthLink, readAuthLink } from '../../utils/authClient'
import { href, navigate } from '../../utils/route'

const BENEFICIOS = [
    { icone: Smartphone, titulo: 'Sem conta também funciona', texto: 'Tudo continua no seu aparelho, mesmo sem internet.' },
    { icone: CloudUpload, titulo: 'Cópia automática (em breve)', texto: 'Com a conta, seus lançamentos vão ficar guardados também fora do celular.' },
    { icone: Lock, titulo: 'Só você vai ler', texto: 'Quando a cópia chegar, os dados vão ser trancados no seu aparelho antes de sair dele.' },
    { icone: WifiOff, titulo: 'Sem propaganda', texto: 'Grátis, sem anúncio e sem venda de dados.' }
]

// Tela /entrar, no modelo do LayoutAuth do Formandos: painel da marca no computador e o formulário ao lado.
// No celular, só o formulário.
function LoginPage() {
    const { data: session, isPending, refetch } = authClient.useSession()
    const [link] = useState(readAuthLink)

    useEffect(() => {
        clearAuthLink()
    }, [])

    useEffect(() => {
        if (!isPending && session?.user) navigate('/dashboard?conta=entrou', { replace: true })
    }, [isPending, session])

    return (
        <main id="conteudo" className="grid min-h-svh lg:grid-cols-2">
            <aside className="vitrine-fundo hidden flex-col justify-between border-r p-12 lg:flex">
                <a href={href('/')} onClick={(event) => { event.preventDefault(); navigate('/') }} className="text-lg font-semibold tracking-tight">
                    Budget App
                </a>
                <div>
                    <h2 className="max-w-md text-4xl font-semibold tracking-tight text-balance">
                        Seu dinheiro <span className="vitrine-texto-gradiente">anotado</span>, no celular e no computador.
                    </h2>
                    <ul className="mt-10 grid max-w-md gap-5">
                        {BENEFICIOS.map((item) => (
                            <li key={item.titulo} className="flex gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background">
                                    <item.icone className="size-4 text-primary" aria-hidden />
                                </span>
                                <div>
                                    <p className="text-sm font-medium">{item.titulo}</p>
                                    <p className="text-sm text-muted-foreground">{item.texto}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="text-sm text-muted-foreground">Dinheiro de casa e do seu negócio, sem complicação.</p>
            </aside>

            <section className="flex flex-col p-4 md:p-10">
                <div className="flex items-center gap-2">
                    <a
                        href={href('/dashboard')}
                        onClick={(event) => { event.preventDefault(); navigate('/dashboard') }}
                        className="inline-flex items-center gap-1.5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" aria-hidden /> Voltar ao app
                    </a>
                    <span className="flex-1 text-center text-lg font-semibold tracking-tight lg:hidden">Budget App</span>
                    <ThemeToggle />
                </div>
                <div className="flex flex-1 items-center justify-center py-8">
                    <div className="w-full max-w-sm">
                        <AuthForms
                            link={link}
                            onSignedIn={() => refetch()}
                            onOpenPrivacy={() => navigate('/dashboard?tela=sobre')}
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default LoginPage
