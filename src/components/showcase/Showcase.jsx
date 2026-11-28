import { useRef } from 'react'
import {
    ArrowRight, BellRing, CalendarCheck, CreditCard, HandCoins, House, Landmark, Lock, Mic, ShieldCheck,
    Sparkles, Store, Type, Users, WifiOff
} from 'lucide-react'
import { Button } from '../ui/button'
import ThemeToggle from '../ThemeToggle'
import { authClient } from '../../utils/authClient'
import { href, navigate } from '../../utils/route'
import { useShowcaseAnimation } from './useShowcaseAnimation'

// Vitrine do Budget App (/), no modelo da vitrine do Formandos.
// O conteúdo aparece completo sem animação; o Anime.js só acrescenta movimento (useShowcaseAnimation)
// e nunca roda para quem pede "menos movimento" no sistema.
const REPO_URL = 'https://github.com/luandersonarlindo/budget-app-vite'

function go(path) {
    return (event) => {
        event.preventDefault()
        navigate(path)
    }
}

function LinkButton({ path, children, variant, size = 'default' }) {
    return (
        <Button asChild variant={variant} size={size}>
            <a href={href(path)} onClick={go(path)}>{children}</a>
        </Button>
    )
}

function Title({ badge, title, text }) {
    return (
        <div data-reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-wide text-[var(--vitrine-a)]">{badge}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
            {text && <p className="mt-3 text-muted-foreground text-pretty">{text}</p>}
        </div>
    )
}

function Header({ signedIn }) {
    const links = [['#recursos', 'Recursos'], ['#como-funciona', 'Como funciona'], ['#para-quem', 'Para quem'], ['#privacidade', 'Privacidade']]
    return (
        <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
                <a href={href('/conheca')} onClick={go('/conheca')} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                    <img src={href('/icons/icon-192.png')} alt="" className="size-7 rounded-md" />
                    Budget App
                </a>
                <nav aria-label="Seções da página" className="hidden items-center gap-6 text-sm md:flex">
                    {links.map(([anchor, label]) => (
                        <a key={anchor} href={anchor} className="text-muted-foreground transition-colors hover:text-foreground">{label}</a>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    {signedIn
                        ? <LinkButton path="/app">Abrir o app<ArrowRight className="h-4 w-4" /></LinkButton>
                        : <LinkButton path="/entrar" variant="outline">Entrar</LinkButton>}
                </div>
            </div>
        </header>
    )
}

const WORDS = [
    { t: 'Saiba', g: false }, { t: 'quanto', g: false }, { t: 'sobra', g: true }, { t: 'no', g: false },
    { t: 'fim', g: true }, { t: 'do', g: true }, { t: 'mês.', g: true }
]

// Exemplo coerente: entram R$ 2.000,00; os gastos somam 68% e sobram 32% (R$ 640,00).
const EXAMPLE = [
    { label: 'Essencial', value: 45 },
    { label: 'Lazer', value: 15 },
    { label: 'Reserva', value: 8 }
]

function Hero({ signedIn }) {
    return (
        <section className="vitrine-fundo relative overflow-hidden">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
                <div>
                    <span data-hero="selo" className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-sm">
                        <Sparkles className="h-3.5 w-3.5 text-[var(--vitrine-a)]" aria-hidden /> Dinheiro de casa e do seu negócio
                    </span>
                    <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance md:text-6xl">
                        {WORDS.map((word, index) => (
                            <span key={index}>
                                <span data-hero="palavra" className={`inline-block ${word.g ? 'vitrine-texto-gradiente' : ''}`}>{word.t}</span>{' '}
                            </span>
                        ))}
                    </h1>
                    <p data-hero="texto" className="mt-5 max-w-xl text-lg text-muted-foreground text-pretty">
                        Anote um gasto em segundos, falando ou digitando. Sem cadastro, sem CPF e funciona até sem internet.
                        Seus lançamentos ficam no seu celular.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <span data-hero="botao">
                            <LinkButton path="/app" size="lg">Começar agora, é grátis<ArrowRight className="h-4 w-4" /></LinkButton>
                        </span>
                        <span data-hero="botao">
                            {signedIn
                                ? <LinkButton path="/app" size="lg" variant="outline">Abrir o app</LinkButton>
                                : <LinkButton path="/entrar" size="lg" variant="outline">Entrar na minha conta</LinkButton>}
                        </span>
                    </div>
                    <p data-hero="texto" className="mt-4 text-sm text-muted-foreground">
                        A conta é opcional. Em breve, ela vai guardar uma cópia automática e mostrar o mesmo conteúdo no celular e no computador.
                    </p>
                </div>

                <div data-hero="painel" className="relative mx-auto w-full max-w-md" aria-label="Exemplo de um mês no Budget App">
                    <div className="rounded-xl border bg-card p-5 shadow-xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground">Novembro · entraram R$ 2.000,00</p>
                                <p className="font-medium">Ainda sobram R$ 640,00</p>
                            </div>
                            <House className="h-5 w-5 text-[var(--vitrine-a)]" aria-hidden />
                        </div>
                        <ul className="mt-5 space-y-3">
                            {EXAMPLE.map((row, index) => (
                                <li key={row.label}>
                                    <div className="flex justify-between text-sm">
                                        <span>{row.label}</span>
                                        <span className="text-muted-foreground">{row.value}% do que entrou</span>
                                    </div>
                                    <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted">
                                        <div
                                            data-barra={row.value}
                                            data-atraso={index * 120}
                                            className="h-full rounded-full bg-gradient-to-r from-[var(--vitrine-a)] to-[var(--vitrine-b)]"
                                            style={{ width: `${row.value}%` }}
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-5 flex items-center gap-2 rounded-lg border bg-background p-3 text-sm">
                            <Mic className="h-4 w-4 shrink-0 text-[var(--vitrine-a)]" aria-hidden />
                            <span className="text-muted-foreground">“mercado 52,30”</span>
                            <span className="ml-auto font-medium text-emerald-700 dark:text-emerald-400">✓ Anotado</span>
                        </div>
                        <p className="mt-4 text-xs text-muted-foreground">Exemplo ilustrativo.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

const FEATURES = [
    { icon: Mic, title: 'Fale ou digite numa linha', text: '“mercado 52,30” ou “vendi 3 marmitas de 18 pra Joana fiado”: o app entende e anota.' },
    { icon: BellRing, title: 'Avisa das contas', text: 'Aviso no celular um dia antes de vencer e lembrete na agenda, também com o site fechado.' },
    { icon: CreditCard, title: 'Parcelas sozinhas', text: '“geladeira 3 de 12”: a próxima parcela já aparece no mês seguinte, com o quanto ainda falta.' },
    { icon: Users, title: 'Dividir as contas', text: 'Anote quem pagou cada gasto e veja o acerto do mês: “Thaís deve R$ 80,00 a Rafael”.' },
    { icon: HandCoins, title: 'Fiado e cobrança', text: 'Quem me deve, com cobrança pronta pelo WhatsApp em um toque.' },
    { icon: Landmark, title: 'DAS do MEI', text: 'Quanto falta para o dia 20, aviso de atraso e o relatório do ano para a declaração.' },
    { icon: CalendarCheck, title: 'Fechar o dia', text: 'Dinheiro, Pix e cartão em dois toques. Ficou dias sem anotar? Lance só o total da semana.' },
    { icon: WifiOff, title: 'Funciona sem internet', text: 'Depois da primeira visita, abre e anota mesmo sem sinal. Dá para pôr na tela inicial.' },
    { icon: Type, title: 'Fácil de ler', text: 'Letra grande em quatro tamanhos, tela escura, botões com nome e leitura em voz alta.' }
]

function Features() {
    return (
        <section id="recursos" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
            <Title badge="Recursos" title="Feito para quem nunca usou um app de finanças" text="Cada parte resolve uma dúvida do dia a dia, sem palavra difícil." />
            <div data-grupo className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((feature) => (
                    <article key={feature.title} data-item className="vitrine-cartao rounded-xl border bg-card p-6">
                        <span className="grid size-11 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--vitrine-a)_12%,transparent)] text-[var(--vitrine-a)]">
                            <feature.icon className="h-5 w-5" aria-hidden />
                        </span>
                        <h3 className="mt-4 font-semibold">{feature.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground text-pretty">{feature.text}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

const STEPS = [
    { title: 'Diga quanto entra', text: 'Salário, bicos e benefícios. O mês já vem com o nome certo.' },
    { title: 'Anote os gastos', text: 'Falando ou digitando, na hora em que acontecem.' },
    { title: 'Veja quanto sobra', text: 'Contas a pagar, parcelas e avisos antes de vencer.' },
    { title: 'Guarde uma cópia', text: 'Num arquivo, com senha se quiser. Em breve, a conta opcional vai guardar sozinha.' }
]

function HowItWorks() {
    return (
        <section id="como-funciona" className="scroll-mt-20 bg-muted/40 py-16 md:py-24">
            <div className="mx-auto w-full max-w-4xl px-4">
                <Title badge="Como funciona" title="Do primeiro gasto ao fim do mês em quatro passos" />
                <ol data-grupo className="relative mt-12 space-y-8 pl-14">
                    <span aria-hidden data-linha className="absolute bottom-2 left-5 top-2 w-0.5 bg-border" />
                    {STEPS.map((step, index) => (
                        <li key={step.title} data-item className="relative">
                            <span className="absolute -left-14 grid size-10 place-items-center rounded-full border-2 border-[var(--vitrine-a)] bg-background font-semibold text-[var(--vitrine-a)]">
                                {index + 1}
                            </span>
                            <h3 className="font-semibold">{step.title}</h3>
                            <p className="mt-1 text-muted-foreground">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

function ForWhom() {
    const cards = [
        { icon: House, title: 'Meu dinheiro de casa', items: ['Quanto entra e quanto sobra', 'Contas fixas e parcelas', 'Dividir as contas com quem mora junto'] },
        { icon: Store, title: 'Meu negócio / vendas', items: ['O que vendi e o que gastei', 'Fiado e cobrança pelo WhatsApp', 'DAS do MEI e lucro por produto'] }
    ]
    return (
        <section id="para-quem" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
            <Title badge="Para quem" title="Para a casa e para quem vende" text="Use um, outro ou os dois no mesmo app." />
            <div data-grupo className="mt-12 grid gap-4 md:grid-cols-2">
                {cards.map((card) => (
                    <article key={card.title} data-item className="vitrine-cartao rounded-xl border bg-card p-6">
                        <card.icon className="h-8 w-8 text-[var(--vitrine-a)]" aria-hidden />
                        <h3 className="mt-3 text-xl font-semibold">{card.title}</h3>
                        <ul className="mt-3 space-y-2 text-muted-foreground">
                            {card.items.map((item) => <li key={item}>• {item}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    )
}

function Privacy() {
    const items = [
        { icon: ShieldCheck, text: 'Sem cadastro, sem CPF e sem dados do banco. A conta é opcional.' },
        { icon: Lock, text: 'Seus lançamentos ficam no seu aparelho. Quando a cópia automática da conta chegar, eles vão sair trancados com uma chave que só o seu aparelho tem.' },
        { icon: Sparkles, text: 'Grátis, sem propaganda e sem venda de dados. O código é aberto no GitHub.' }
    ]
    return (
        <section id="privacidade" className="scroll-mt-20 bg-muted/40 py-16 md:py-24">
            <div className="mx-auto w-full max-w-4xl px-4">
                <Title badge="Privacidade" title="Seus dados são seus" />
                <ul data-grupo className="mt-10 grid gap-4">
                    {items.map((item) => (
                        <li key={item.text} data-item className="flex items-start gap-3 rounded-xl border bg-card p-4">
                            <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vitrine-a)]" aria-hidden />
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>
                <p data-reveal className="mt-6 rounded-xl border-2 border-[var(--vitrine-a)] bg-background p-4 text-sm">
                    <strong>Cuidado com golpes:</strong> o Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco.
                </p>
            </div>
        </section>
    )
}

function FinalCall({ signedIn }) {
    return (
        <section className="vitrine-fundo py-16 md:py-24">
            <div data-reveal className="mx-auto max-w-2xl px-4 text-center">
                <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                    Comece pelo <span className="vitrine-texto-gradiente">quanto entra neste mês</span>.
                </h2>
                <p className="mt-3 text-muted-foreground">Leva menos de um minuto e não pede nada além disso.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <LinkButton path="/app" size="lg">Começar agora<ArrowRight className="h-4 w-4" /></LinkButton>
                    {!signedIn && <LinkButton path="/entrar" size="lg" variant="outline">Entrar na minha conta</LinkButton>}
                </div>
            </div>
        </section>
    )
}

function Footer() {
    return (
        <footer className="border-t">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <p>Budget App · projeto pessoal de estudo de Luanderson Arlindo</p>
                <div className="flex gap-4">
                    <a className="underline" href={href('/app?tela=sobre')} onClick={go('/app?tela=sobre')}>Sobre e privacidade</a>
                    <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">Código no GitHub</a>
                </div>
            </div>
        </footer>
    )
}

function Showcase() {
    const root = useRef(null)
    const { data: session } = authClient.useSession()
    const signedIn = Boolean(session?.user)
    useShowcaseAnimation(root)

    return (
        <div ref={root} data-vitrine className="min-h-svh">
            <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2">
                Pular para o conteúdo
            </a>
            <Header signedIn={signedIn} />
            <main id="conteudo" tabIndex={-1} className="outline-none">
                <Hero signedIn={signedIn} />
                <Features />
                <HowItWorks />
                <ForWhom />
                <Privacy />
                <FinalCall signedIn={signedIn} />
            </main>
            <Footer />
        </div>
    )
}

export default Showcase
