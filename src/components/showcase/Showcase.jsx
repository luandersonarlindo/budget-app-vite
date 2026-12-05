import { useRef } from 'react'
import {
    ArrowRight, BellRing, CalendarCheck, Check, CreditCard, Eye, HandCoins, House, Landmark, Lock, Mic, PiggyBank,
    ShieldCheck, Sparkles, Store, Type, Users, Wallet, WifiOff
} from 'lucide-react'
import ChecklistAmico from './ChecklistAmico'
import { Button } from '../ui/button'
import ThemeToggle from '../ThemeToggle'
import { authClient } from '../../utils/authClient'
import { hasUserData } from '../../utils/backup'
import { canStartDemo, startDemo } from '../../utils/demo'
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
                <a href={href('/')} onClick={go('/')} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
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
                        ? <LinkButton path="/dashboard">Abrir o app<ArrowRight className="h-4 w-4" /></LinkButton>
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
    { label: 'Contas da casa', value: 30 },
    { label: 'Mercado e comida', value: 25 },
    { label: 'Transporte', value: 13 }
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
                        Anote um gasto em segundos, falando ou digitando. Só pede e-mail ou Google, sem CPF, e funciona até sem internet.
                        Seus lançamentos ficam no seu celular.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <span data-hero="botao">
                            <LinkButton path={signedIn ? '/dashboard' : '/entrar?modo=criar'} size="lg">{signedIn ? 'Abrir o app' : 'Criar conta grátis'}<ArrowRight className="h-4 w-4" /></LinkButton>
                        </span>
                        <span data-hero="botao">
                            {!signedIn && <LinkButton path="/entrar" size="lg" variant="outline">Já tenho conta</LinkButton>}
                        </span>
                    </div>
                    {/* RF-07: ver o app por dentro antes de criar a conta. Só num aparelho sem lançamentos. */}
                    {!signedIn && canStartDemo() && (
                        <p data-hero="texto" className="mt-3 text-sm">
                            <a
                                className="font-medium underline underline-offset-4"
                                href={href('/dashboard')}
                                onClick={(event) => { event.preventDefault(); if (startDemo()) navigate('/dashboard') }}
                            >
                                Ver um exemplo antes, sem criar conta
                            </a>
                        </p>
                    )}
                    <p data-hero="texto" className="mt-4 text-sm text-muted-foreground">
                        Com a cópia automática ligada, o mesmo conteúdo aparece no celular e no computador.
                    </p>
                </div>

                <div data-hero="painel" className="relative mx-auto w-full max-w-md" aria-label="Exemplo de um mês no Budget App">
                    {/* Enfeites ao redor do painel, longe do texto (como na vitrine do Formandos). */}
                    <span aria-hidden data-flutuar className="absolute -right-3 -top-8 text-4xl">💰</span>
                    <span aria-hidden data-flutuar className="absolute -left-2 top-1/2 text-3xl md:-left-8">🧾</span>
                    <span aria-hidden data-flutuar className="absolute -bottom-8 -right-2 text-4xl md:-right-6">📱</span>
                    <span aria-hidden data-flutuar className="absolute -bottom-6 left-6 text-2xl">✅</span>
                    <div className="rounded-xl border bg-card p-5 shadow-xl shadow-[color-mix(in_oklch,var(--vitrine-a)_18%,transparent)]">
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
                            <span className="ml-auto font-medium text-success">✓ Anotado</span>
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
    { icon: Landmark, title: 'Relatório do ano', text: 'O faturamento de cada mês, pronto para a declaração anual do MEI.' },
    { icon: CalendarCheck, title: 'Fechar o dia', text: 'Dinheiro, Pix e cartão em dois toques. Ficou dias sem anotar? Lance só o total da semana.' },
    { icon: WifiOff, title: 'Funciona sem internet', text: 'Depois da primeira visita, abre e anota mesmo sem sinal. Dá para pôr na tela inicial.' },
    { icon: Type, title: 'Fácil de ler', text: 'Letra grande em quatro tamanhos, tela escura e botões com nome escrito.' }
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
    { icon: Wallet, title: 'Diga quanto entra', text: 'Salário, bicos e benefícios. O mês já vem com o nome certo.' },
    { icon: Mic, title: 'Anote os gastos', text: 'Falando ou digitando, na hora em que acontecem.' },
    { icon: Eye, title: 'Veja quanto sobra', text: 'Contas a pagar, parcelas e avisos antes de vencer.' },
    { icon: ShieldCheck, title: 'Guarde uma cópia', text: 'Ligue a cópia automática na conta, ou salve num arquivo com senha.' }
]

function HowItWorks() {
    return (
        <section id="como-funciona" className="scroll-mt-20 bg-muted/40 py-16 md:py-24">
            <div className="mx-auto w-full max-w-4xl px-4">
                <Title badge="Como funciona" title="Do primeiro gasto ao fim do mês em quatro passos" />
                <ol data-grupo className="relative mt-12 space-y-8 pl-14">
                    <span aria-hidden className="absolute bottom-2 left-5 top-2 w-0.5 bg-border" />
                    <span aria-hidden data-linha className="absolute bottom-2 left-5 top-2 w-0.5 bg-gradient-to-b from-[var(--vitrine-a)] to-[var(--vitrine-b)]" />
                    {STEPS.map((step, index) => (
                        <li key={step.title} data-item className="relative">
                            <span className="absolute -left-14 top-0 grid size-10 place-items-center rounded-full border-2 bg-background text-sm font-semibold text-[var(--vitrine-a)]">
                                {index + 1}
                            </span>
                            <div className="rounded-xl border bg-card p-5">
                                <h3 className="flex items-center gap-2 font-semibold">
                                    <step.icon className="h-4 w-4 text-[var(--vitrine-a)]" aria-hidden /> {step.title}
                                </h3>
                                <p className="mt-1.5 text-sm text-muted-foreground text-pretty">{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

// Números do próprio app (não são estatísticas de uso): o que cada pessoa encontra ao abrir.
const NUMBERS = [
    { value: 0, label: 'propagandas' },
    { value: 2, label: 'partes: casa e negócio' },
    { value: 3, label: 'formas no "Fechar o dia": dinheiro, Pix e cartão' },
    { value: 4, label: 'tamanhos de letra' }
]

function Numbers() {
    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <Title badge="Simples de verdade" title="Pouca coisa para aprender" text="O app pede o mínimo e explica cada campo com um exemplo." />
            <dl data-grupo className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {NUMBERS.map((item) => (
                    <div key={item.label} data-item className="flex flex-col-reverse rounded-xl border bg-card p-6 text-center">
                        <dt className="mt-1 text-sm text-muted-foreground">{item.label}</dt>
                        <dd className="vitrine-texto-gradiente text-5xl font-semibold tabular-nums" data-contar={item.value}>{item.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

function ForWhom() {
    const cards = [
        { icon: House, title: 'Meu dinheiro de casa', items: ['Quanto entra e quanto sobra', 'Contas fixas e parcelas', 'Dividir as contas com quem mora junto'] },
        { icon: Store, title: 'Meu negócio / vendas', items: ['O que vendi e o que gastei', 'Fiado e cobrança pelo WhatsApp', 'Lucro por produto e relatório do ano'] }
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
        { icon: ShieldCheck, text: 'Só pede e-mail ou Google para entrar. Sem CPF e sem dados do banco.' },
        { icon: Lock, text: 'Seus lançamentos ficam no seu aparelho. Na cópia automática, eles saem trancados com uma chave que só os seus aparelhos têm: nem quem cuida do servidor consegue ler.' },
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
                <p data-reveal className="mt-4 text-sm">
                    Quem faz o app, quem paga a conta, onde ficam os dados e como levar tudo embora:{' '}
                    <a className="font-medium underline" href={href('/quem-responde')} onClick={go('/quem-responde')}>veja quem responde pelo Budget App</a>.
                </p>
            </div>
        </section>
    )
}

const REASONS = [
    'Avisa um dia antes de cada conta vencer',
    'Mostra quanto ainda falta das parcelas',
    'Lembra de quem está devendo fiado'
]

// Ilustração "Checklist" da coleção Amico (Storyset), a mesma adaptação de cores usada no Formandos.
function Illustration() {
    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal>
                    <p className="text-sm font-medium uppercase tracking-wide text-[var(--vitrine-a)]">Contas em dia</p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                        Nada de descobrir a conta atrasada no fim do mês
                    </h2>
                    <p className="mt-3 text-muted-foreground text-pretty">
                        Anote a conta uma vez, marque como fixa ou parcelada, e o app cuida de lembrar você.
                    </p>
                    <ul data-grupo className="mt-6 space-y-2.5">
                        {REASONS.map((reason) => (
                            <li key={reason} data-item className="flex items-center gap-2.5">
                                <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--vitrine-a)] text-primary-foreground">
                                    <Check className="h-3.5 w-3.5" />
                                </span>
                                <span className="text-sm">{reason}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div data-amico className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg">
                    <ChecklistAmico className="h-auto w-full" />
                </div>
            </div>
        </section>
    )
}

function FinalCall({ signedIn }) {
    return (
        <section className="px-4 pb-16 md:pb-24">
            <div data-reveal className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-[var(--vitrine-a)] to-[var(--vitrine-b)] px-6 py-14 text-center text-primary-foreground">
                <PiggyBank className="mx-auto h-9 w-9" aria-hidden />
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                    Comece pelo quanto entra neste mês
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-pretty">Crie a conta com o Google ou com e-mail e diga quanto entra. Leva poucos minutos.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button asChild size="lg" variant="secondary">
                        <a href={href(signedIn ? '/dashboard' : '/entrar?modo=criar')} onClick={go(signedIn ? '/dashboard' : '/entrar?modo=criar')}>{signedIn ? 'Abrir o app' : 'Criar conta grátis'}<ArrowRight className="h-4 w-4" /></a>
                    </Button>
                    {!signedIn && (
                        <Button asChild size="lg" variant="outline" className="border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                            <a href={href('/entrar')} onClick={go('/entrar')}>Já tenho conta</a>
                        </Button>
                    )}
                </div>
            </div>
        </section>
    )
}

function Footer() {
    return (
        <footer className="border-t">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <p>Budget App · projeto independente de Luanderson Arlindo, de Lagoa de Itaenga-PE</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <a className="underline" href={href('/privacidade')} onClick={go('/privacidade')}>Privacidade</a>
                    <a className="underline" href={href('/termos')} onClick={go('/termos')}>Termos</a>
                    <a className="underline" href={href('/quem-responde')} onClick={go('/quem-responde')}>Quem responde</a>
                    <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">Código no GitHub</a>
                    {/* Atribuição exigida pelos termos da Freepik para a ilustração Amico. */}
                    <a className="underline" href="https://storyset.com/amico" target="_blank" rel="noreferrer">Ilustração Amico por Storyset</a>
                </div>
            </div>
        </footer>
    )
}

function Showcase() {
    const root = useRef(null)
    const { data: session } = authClient.useSession()
    // "Abrir o app" para quem já entrou na conta ou já tem lançamentos neste aparelho.
    const signedIn = Boolean(session?.user) || hasUserData()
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
                <Numbers />
                <ForWhom />
                <Illustration />
                <Privacy />
                <FinalCall signedIn={signedIn} />
            </main>
            <Footer />
        </div>
    )
}

export default Showcase
