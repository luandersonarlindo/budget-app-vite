import { useEffect, useState } from 'react'
import { ArrowLeft, CloudUpload, Lock, Megaphone, WifiOff } from 'lucide-react'
import AuthForms from './AuthForms'
import ThemeToggle from '../ThemeToggle'
import { authClient, clearAuthLink, readAuthLink } from '../../utils/authClient'
import { href, navigate } from '../../utils/route'

const BENEFICIOS = [
    { icone: WifiOff, titulo: 'Funciona sem internet', texto: 'Depois de entrar uma vez, o app abre e anota mesmo sem sinal.' },
    { icone: CloudUpload, titulo: 'Cópia automática', texto: 'Ligue em "Minha conta": seus lançamentos ficam guardados também fora do celular.' },
    { icone: Lock, titulo: 'Só você lê', texto: 'A cópia é trancada no seu aparelho antes de sair dele.' },
    { icone: Megaphone, titulo: 'Sem propaganda', texto: 'Grátis, sem anúncio e sem venda de dados.' }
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
        <main id="conteudo" className="grid min-h-svh grid-cols-1 lg:grid-cols-2">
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
                <p className="text-sm text-muted-foreground">
                    Dinheiro de casa e do seu negócio, sem complicação ·{' '}
                    <a className="underline" href={href('/privacidade')} onClick={(event) => { event.preventDefault(); navigate('/privacidade') }}>Privacidade</a> ·{' '}
                    <a className="underline" href={href('/termos')} onClick={(event) => { event.preventDefault(); navigate('/termos') }}>Termos</a> ·{' '}
                    <a className="underline" href={href('/quem-responde')} onClick={(event) => { event.preventDefault(); navigate('/quem-responde') }}>Quem responde</a>
                </p>
            </aside>

            <section className="flex min-w-0 flex-col p-4 md:p-10">
                <div className="flex items-center gap-2">
                    <a
                        href={href('/')}
                        onClick={(event) => { event.preventDefault(); navigate('/') }}
                        className="inline-flex items-center gap-1.5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" aria-hidden /> Início
                    </a>
                    <span className="flex-1 text-center text-lg font-semibold tracking-tight lg:hidden">Budget App</span>
                    <ThemeToggle />
                </div>
                <div className="flex flex-1 items-center justify-center py-8">
                    <div className="w-full max-w-sm">
                        <AuthForms
                            link={link}
                            onSignedIn={() => refetch()}
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default LoginPage
