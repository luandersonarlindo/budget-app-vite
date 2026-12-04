import { ArrowLeft } from 'lucide-react'
import ThemeToggle from '../ThemeToggle'
import { cameFromApp, href, navigate } from '../../utils/route'
import { CONTROLLER } from '../../utils/company'

const go = (path) => (event) => {
    event.preventDefault()
    navigate(path)
}

// Moldura das páginas públicas /privacidade, /termos e /quem-responde (abrem sem login).
function LegalLayout({ title, version, children }) {
    const back = cameFromApp() ? { path: '/dashboard', label: 'Voltar para o app' } : { path: '/', label: 'Budget App' }
    return (
        <div className="min-h-svh">
            <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
                <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-3">
                    <a href={href(back.path)} onClick={go(back.path)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-4 w-4" aria-hidden /> {back.label}
                    </a>
                    <ThemeToggle />
                </div>
            </header>
            <main id="conteudo" className="mx-auto w-full max-w-3xl px-4 py-10">
                <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                <p className="mt-2 text-sm text-muted-foreground">{version}</p>
                <div className="legal-texto mt-8 space-y-6 text-[15px] leading-relaxed">{children}</div>
                <aside className="mt-10 rounded-xl border p-4 text-sm">
                    <p className="font-medium">Fale com o responsável pelos seus dados</p>
                    <p className="mt-1">{CONTROLLER.name} · {CONTROLLER.role} · {CONTROLLER.city}</p>
                    <p className="mt-1"><a className="underline" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a></p>
                </aside>
                <nav className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground" aria-label="Documentos">
                    <a className="underline" href={href('/privacidade')} onClick={go('/privacidade')}>Política de Privacidade</a>
                    <a className="underline" href={href('/termos')} onClick={go('/termos')}>Termos de Uso</a>
                    <a className="underline" href={href('/quem-responde')} onClick={go('/quem-responde')}>Quem responde pelo app</a>
                </nav>
            </main>
        </div>
    )
}

export function Section({ title, children }) {
    return (
        <section className="space-y-2">
            <h2 className="text-xl font-semibold">{title}</h2>
            {children}
        </section>
    )
}

export default LegalLayout
