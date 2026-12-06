import { useState } from 'react'
import { ArrowRight, Check, Mic, Pause, Play } from 'lucide-react'
import ChecklistAmico from './ChecklistAmico'
import { Button } from '../ui/button'
import ThemeToggle from '../ThemeToggle'
import { authClient } from '../../utils/authClient'
import { hasUserData } from '../../utils/backup'
import { canStartDemo, inDemo, startDemo } from '../../utils/demo'
import { href, navigate } from '../../utils/route'

/*
  Vitrine (/), refeita em 2026-12-05 com a taste-skill, no mundo "A cédula" do app (docs/DESIGN.md).
  Tipo: software (app de finanças). Sorteio da skill: herói "collage" (texto à esquerda, a janela do app
  num fundo verde-claro à direita, cortada pela moldura, e um cartão pequeno com o resultado);
  cabeçalho simples (o "nav-mega" pedia um cartão com foto, e o app não tem fotos: sorteado de novo
  para "nav-centre"); fechamento "close-type"; rodapé "footer-dark"; ritmo "dark-band" (a seção do
  negócio na cor da nota); botões "arrow"; marca: o ícone do app.
  Telas, de cima para baixo: herói · o mês · o negócio (faixa escura) · contas e parcelas · perguntas · fechamento.
  Nada inventado: sem depoimento, sem número de usuários. Os valores das janelas são de exemplo e só
  aparecem dentro da imagem do app.
*/
const REPO_URL = 'https://github.com/luandersonarlindo/budget-app-vite'

function go(path) {
    return (event) => {
        event.preventDefault()
        navigate(path)
    }
}

function Wrap({ className = '', children }) {
    return <div className={`wrap mx-auto w-full max-w-[1200px] px-6 md:px-12 xl:px-0 ${className}`}>{children}</div>
}

// Toda seção ocupa uma tela inteira (duas no celular quando precisa), com o h2 no topo.
function Section({ id, className = '', children, label }) {
    return (
        <section id={id} aria-label={label} className={`scroll-mt-0 pt-24 pb-20 lg:pt-[120px] lg:pb-[120px] ${className}`}>
            <Wrap>{children}</Wrap>
        </section>
    )
}

function MainAction({ signedIn, size = 'default', className = '' }) {
    const path = signedIn ? '/dashboard' : '/entrar?modo=criar'
    return (
        <Button asChild size={size} className={`group ${className}`}>
            <a href={href(path)} onClick={go(path)}>
                {signedIn ? 'Abrir o app' : 'Criar conta grátis'}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden />
            </a>
        </Button>
    )
}

function Header({ signedIn }) {
    const links = [['#mes', 'O mês'], ['#negocio', 'O negócio'], ['#contas', 'Contas'], ['#perguntas', 'Perguntas']]
    return (
        <header className="nav fixed inset-x-0 top-0 z-40 border-b bg-background">
            <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-2 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2">
                Pular para o conteúdo
            </a>
            <Wrap className="flex min-h-[72px] items-center justify-between gap-4 whitespace-nowrap">
                <a href="#topo" className="flex min-h-11 items-center gap-2.5 text-lg font-extrabold">
                    <img src={href('/icons/icon-192.png')} alt="" className="vitrine-marca-icone size-8 rounded-md" />
                    <span>Budget App</span>
                </a>
                <nav aria-label="Partes da página" className="vitrine-ancoras hidden items-center gap-7 lg:flex">
                    {links.map(([anchor, label]) => (
                        <a key={anchor} href={anchor} className="vitrine-link font-medium">{label}</a>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <div className="vitrine-tema-topo"><ThemeToggle /></div>
                    {!signedIn && (
                        <a href={href('/entrar')} onClick={go('/entrar')} className="vitrine-link hidden min-h-11 items-center px-2 font-semibold sm:inline-flex">Entrar</a>
                    )}
                    <MainAction signedIn={signedIn} className="hidden md:inline-flex" />
                </div>
            </Wrap>
        </header>
    )
}

// A janela do app (imagem feita de HTML, com dados de exemplo). Fica fora da árvore de leitura:
// o leitor de tela recebe a descrição.
function MonthWindow({ compact = false, quick = false }) {
    return (
        <div data-ui className="app-frame @container overflow-hidden rounded-lg border bg-background">
            <div className="flex items-center justify-between gap-3 border-b bg-card px-4 py-2.5 text-sm">
                <span className="font-bold">Dinheiro de casa</span>
                <span className="text-muted-foreground">Meses</span>
            </div>
            <div className="space-y-3 p-4">
                <p className="titulo text-2xl">Dezembro 2026</p>
                {/* Na ordem do app: a sobra primeiro, o anotar logo abaixo. Assim o número aparece mesmo com a janela cortada. */}
                <div className="nota rounded-lg px-4 pt-3 pb-4">
                    <p className="text-sm font-semibold text-nota-suave">Sobra depois de pagar tudo</p>
                    <p className="numeral mt-1.5 text-[min(3rem,13cqi)] whitespace-nowrap"><span className="mr-1 align-[0.9em] text-[0.4em] font-bold">R$</span>413,00</p>
                    <p className="mt-1.5 text-sm font-medium">Dá R$&nbsp;15,88 por dia até o dia 5.</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold tabular-nums">
                        <li data-cedula className="rounded-sm bg-cedula px-2 py-1 text-cedula-foreground">2 × R$ 200</li>
                        <li data-cedula className="rounded-sm bg-cedula px-2 py-1 text-cedula-foreground">1 × R$ 10</li>
                        <li data-cedula className="rounded-sm bg-cedula px-2 py-1 text-cedula-foreground">1 × R$ 2</li>
                        <li data-cedula className="rounded-2xl bg-moeda px-2 py-1 text-moeda-foreground">R$ 1,00 em moedas</li>
                    </ul>
                </div>
                {quick && <QuickRow />}
                {!compact && (
                    <dl className="flex flex-wrap gap-px overflow-hidden rounded-lg border bg-border text-sm tabular-nums">
                        {[['Entrou', 'R$ 2.300'], ['Já paguei', 'R$ 1.420'], ['Falta pagar', 'R$ 467']].map(([label, value], index) => (
                            <div key={label} className="min-w-0 flex-1 basis-[6.5rem] bg-card px-3 py-2">
                                <dt className="text-muted-foreground">{label}</dt>
                                <dd className={`text-base font-bold whitespace-nowrap ${index === 2 ? 'text-warning' : ''}`}>{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {!compact && (
                    <ul className="divide-y rounded-lg border bg-card text-sm">
                        {[['Luz', 'Vencida', 'text-destructive', 'R$ 148,00'], ['Geladeira 4 de 12', 'Falta pagar', 'text-warning', 'R$ 219,00'], ['Água', 'Falta pagar', 'text-warning', 'R$ 100,00'], ['Aluguel', 'Paga', 'text-success', 'R$ 900,00'], ['Internet', 'Paga', 'text-success', 'R$ 99,90']].map(([name, state, tone, value]) => (
                            <li key={name} className="flex flex-wrap items-center justify-between gap-x-3 px-3 py-2.5">
                                <span><span className="block font-semibold">{name}</span><span className={`font-semibold ${tone}`}>{state}</span></span>
                                <span className="ml-auto shrink-0 font-bold whitespace-nowrap tabular-nums">{value}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}

// A linha de anotar dentro da janela do herói (antes era um cartão solto que cobria a lista e sumia
// no celular; crítica de 2026-12-05): digita "mercado 52,30" e mostra onde caiu. Roda ao abrir e
// de novo quando o ponteiro entra; parada em quem pede menos movimento (CSS).
function QuickRow() {
    const [run, setRun] = useState(0)
    return (
        <div key={run} onPointerEnter={() => setRun((n) => n + 1)} className="vitrine-anotar flex min-h-11 items-center justify-between gap-2 rounded-md border border-input bg-card px-3 py-2 text-sm">
            <span className="flex min-w-0 items-center gap-2">
                <Mic className="h-4 w-4 shrink-0 text-destaque" aria-hidden />
                <span className="vitrine-digitar inline-block overflow-hidden align-bottom whitespace-nowrap">mercado 52,30</span>
            </span>
            <span className="vitrine-anotado flex shrink-0 items-center gap-1.5 font-semibold text-success">
                <Check className="h-4 w-4" aria-hidden />
                Mercado e comida
            </span>
        </div>
    )
}

function Hero({ signedIn }) {
    const demo = !signedIn && canStartDemo()
    return (
        <section id="topo" className="relative h-svh min-h-[640px] pt-24 pb-6 lg:h-auto lg:min-h-svh lg:pt-[120px] lg:pb-16" data-enter>
            <Wrap className="grid h-full grid-rows-[auto_1fr] gap-6 lg:h-auto lg:min-h-[max(calc(100svh-184px),576px)] lg:grid-cols-12 lg:grid-rows-1 lg:gap-6">
                <div className="lg:col-span-5 lg:self-center">
                    <h1 className="titulo vitrine-entra text-[clamp(2.25rem,6.5vw,3.25rem)] leading-[1.04] text-balance">
                        App de contas da casa e do pequeno negócio
                    </h1>
                    <p className="vitrine-entra mt-4 max-w-[34rem] text-base text-muted-foreground sm:text-lg text-pretty [animation-delay:80ms]">
                        Anote um gasto em segundos, falando ou digitando, e veja quanto sobra no mês. Funciona sem internet e não pede CPF nem dados do banco.
                    </p>
                    <div className="vitrine-entra mt-6 flex flex-wrap gap-3 [animation-delay:160ms]">
                        <MainAction signedIn={signedIn} size="lg" />
                        {demo && (
                            <Button asChild size="lg" variant="outline">
                                <a href={href('/dashboard')} onClick={(event) => { event.preventDefault(); if (inDemo() || startDemo()) navigate('/dashboard') }}>
                                    {inDemo() ? 'Voltar ao exemplo' : 'Ver um exemplo do app'}
                                </a>
                            </Button>
                        )}
                    </div>
                    <p className="vitrine-entra mt-4 font-semibold [animation-delay:200ms]">R$ 0 por mês, sem propaganda.</p>
                    {/* No celular o "Entrar" do topo não cabe: quem já tem conta acha a porta aqui (crítica de 2026-12-05). */}
                    {!signedIn && (
                        <p className="vitrine-entra text-muted-foreground sm:hidden [animation-delay:200ms]">
                            Já tem conta? <a href={href('/entrar')} onClick={go('/entrar')} className="vitrine-link inline-flex min-h-11 items-center font-semibold text-foreground">Entrar</a>
                        </p>
                    )}
                    {/* Com a letra Maior no celular, o botão do tema não cabe no topo e desce para cá (index.css). */}
                    <div className="vitrine-tema-heroi mt-4 hidden"><ThemeToggle /></div>
                </div>

                {/* A arte: fundo verde-claro liso (sem degradê, DESIGN.md); a janela fica inteira na largura e passa só da borda de baixo. */}
                <div className="vitrine-arte vitrine-entra relative min-h-[200px] overflow-hidden rounded-xl bg-secondary lg:col-span-6 lg:col-start-7 lg:h-full [animation-delay:120ms]">
                    <p className="sr-only">Imagem do app: anotando "mercado 52,30", que cai em Mercado e comida, e o mês de dezembro com R$ 413,00 de sobra, mostrados também em notas e moedas.</p>
                    <div aria-hidden className="absolute top-6 left-6 w-[calc(100%-48px)] sm:top-10 sm:left-10 sm:w-[calc(100%-80px)] lg:top-16 lg:left-16 lg:w-[calc(100%-128px)]">
                        <div className="max-w-[560px]"><MonthWindow quick /></div>
                    </div>
                </div>
            </Wrap>
        </section>
    )
}

function MonthSection() {
    const months = [['Dezembro 2026', 'R$ 413,00', false], ['Novembro 2026', 'R$ 186,40', false], ['Outubro 2026', 'R$ 92,10', true]]
    const bars = [['Mercado e comida', 640.3], ['Contas da casa', 467], ['Remédio', 142.9], ['Gás', 115]]
    return (
        <Section id="mes" label="O mês">
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                    <h2 className="titulo text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-balance">Cada mês mostra quanto sobra e para onde foi</h2>
                    <p className="mt-3 max-w-[36rem] text-lg text-muted-foreground text-pretty">
                        Os meses ficam lado a lado, com a sobra de cada um. Dentro do mês, os últimos gastos e quanto foi para cada tipo.
                    </p>
                </div>
            </div>
            {/* A janela do app grande: a lista de meses ao lado do mês aberto. */}
            <div aria-hidden data-ui className="app-frame mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-xl border bg-card md:grid-cols-[17rem_minmax(0,1fr)]">
                <div className="hidden border-r bg-background p-5 md:block">
                    <p className="font-bold">Meses</p>
                    <ul className="mt-3 space-y-px overflow-hidden rounded-lg border bg-border">
                        {months.map(([name, value, low], index) => (
                            <li key={name} className={`px-4 py-3 ${index === 0 ? 'bg-destaque-suave' : 'bg-card'}`}>
                                <p className="text-sm text-muted-foreground">{name}</p>
                                <p className={`numeral mt-1 text-2xl ${low ? 'text-warning' : ''}`}>{value}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 p-5 lg:grid-cols-2 lg:p-8">
                    <div className="space-y-3">
                        <p className="font-bold">Últimos gastos</p>
                        {/* Gastos do dia a dia, não as contas: as contas já aparecem no herói e na seção seguinte. */}
                        <ul className="divide-y rounded-lg border bg-background">
                            {[['Mercado', 'Ontem · Mercado e comida', 'R$ 86,40'], ['Farmácia', '03/12 · Remédio', 'R$ 42,90'], ['Botijão de gás', '02/12 · Gás', 'R$ 115,00'], ['Padaria', '02/12 · Mercado e comida', 'R$ 12,50']].map(([name, when, value]) => (
                                <li key={name} className="flex flex-wrap items-center justify-between gap-x-3 px-4 py-3">
                                    <span><span className="block font-semibold">{name}</span><span className="text-sm text-muted-foreground">{when}</span></span>
                                    <span className="ml-auto shrink-0 font-bold whitespace-nowrap tabular-nums">{value}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <p className="font-bold">Para onde foi o dinheiro</p>
                        <ul className="space-y-3">
                            {bars.map(([label, value]) => (
                                <li key={label}>
                                    <div className="flex justify-between gap-3 text-sm"><span className="min-w-0">{label}</span><span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">R$ {value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span></div>
                                    <div className="mt-1 h-3 rounded-r-[4px] bg-viz-serie-1" style={{ width: `${(value / 640.3) * 100}%` }} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </Section>
    )
}

function BusinessSection() {
    return (
        <Section id="negocio" label="O negócio" className="vitrine-escuro bg-nota text-nota-foreground">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-5">
                    <h2 className="titulo text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-balance">O negócio separado da casa</h2>
                    <p className="mt-3 text-lg text-pretty">
                        Anote o que vendeu e o que gastou no negócio. O que você retira para casa não conta como gasto, então o lucro sai certo.
                    </p>
                    <ul className="mt-8 space-y-px overflow-hidden rounded-lg border border-[var(--nota-linha)] bg-[var(--nota-linha)]">
                        {['Quem me deve, com a cobrança pronta no WhatsApp', 'Dinheiro, Pix e cartão ao fechar o dia', 'O faturamento do ano para a declaração do MEI'].map((item) => (
                            <li key={item} className="bg-nota px-4 py-3.5 font-medium text-pretty">{item}</li>
                        ))}
                    </ul>
                </div>
                <div aria-hidden className="lg:col-span-6 lg:col-start-7">
                    <div data-ui className="app-frame @container overflow-hidden rounded-xl border border-nota-foreground/20 bg-background text-foreground">
                        <div className="border-b bg-card px-5 py-3 font-bold">Meu negócio · Dezembro</div>
                        <div className="space-y-5 p-5">
                            <div className="nota rounded-lg px-4 pt-3 pb-4">
                                <p className="text-sm font-semibold text-nota-suave">Lucrei (vendi menos gastei)</p>
                                <p className="numeral mt-1.5 text-[min(3rem,13cqi)] whitespace-nowrap"><span className="mr-1 align-[0.9em] text-[0.4em] font-bold">R$</span>199,00</p>
                                <p className="mt-1.5 text-sm font-medium">De cada R$ 100 que entraram, sobraram R$&nbsp;48,07.</p>
                            </div>
                            {[['Vendi', 'R$ 414,00', 'bg-viz-entrada', 100], ['Gastei', 'R$ 215,00', 'bg-viz-saida', 52]].map(([label, value, fill, width]) => (
                                <div key={label}>
                                    <div className="flex justify-between gap-3"><span className="min-w-0">{label}</span><span className="ml-auto shrink-0 font-bold whitespace-nowrap tabular-nums">{value}</span></div>
                                    <div className={`mt-1 h-3 rounded-r-[4px] ${fill}`} style={{ width: `${width}%` }} />
                                </div>
                            ))}
                            {/* A mesma linha do app: palavra de estado, "Recebi tudo" e "Opções" (onde fica o "Cobrar no WhatsApp"). */}
                            <div className="rounded-lg border bg-card px-4 py-3">
                                <div className="flex flex-wrap items-start justify-between gap-x-3">
                                    <span className="min-w-0"><span className="block font-semibold">Bolo de pote · Rita</span><span className="text-sm font-semibold text-warning">Falta receber</span></span>
                                    <span className="ml-auto shrink-0 font-bold whitespace-nowrap tabular-nums">R$ 90,00</span>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    <span className="inline-flex min-h-11 flex-[1_0_auto] items-center justify-center gap-1.5 rounded-md border border-success/50 bg-success/10 px-4 font-semibold whitespace-nowrap text-success"><Check className="size-4" />Recebi tudo</span>
                                    <span className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-input px-4 font-semibold whitespace-nowrap">··· Opções</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Trades />
        </Section>
    )
}

// Momento sorteado pela taste-skill (marquee-row): os ofícios de quem vende, numa fila que anda devagar.
// Para sob o ponteiro, tem botão de pausar e fica parada para quem pede menos movimento.
const TRADES = ['Marmita', 'Bolo de pote', 'Manicure', 'Costura', 'Salgados', 'Feira', 'Diarista', 'Cabeleireira', 'Doces', 'Açaí', 'Conserto de celular', 'Revenda de cosméticos']

function Trades() {
    const [paused, setPaused] = useState(false)
    const row = TRADES.map((trade) => <li key={trade} className="whitespace-nowrap">{trade}</li>)
    return (
        <div data-moment="marquee-row" className="mt-14 flex items-center gap-4">
            <p className="sr-only">Quem vende: {TRADES.join(', ')}.</p>
            <div aria-hidden className="vitrine-fila min-w-0 flex-1 overflow-hidden" data-paused={paused || undefined}>
                <ul className="vitrine-fila-trilho flex w-max gap-10 text-xl font-bold">
                    {row}
                    {TRADES.map((trade) => <li key={`${trade}-2`} className="whitespace-nowrap">{trade}</li>)}
                </ul>
            </div>
            <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="vitrine-fila-botao grid size-11 shrink-0 place-items-center rounded-full border border-nota-foreground/40 outline-none hover:bg-[var(--nota-linha)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nota-foreground"
                aria-label={paused ? 'Continuar a fila de ofícios' : 'Pausar a fila de ofícios'}
            >
                {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
            </button>
        </div>
    )
}

function BillsSection() {
    return (
        <Section id="contas" label="Contas e parcelas">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-5">
                    <h2 className="titulo text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-balance">Aviso um dia antes de a conta vencer</h2>
                    <p className="mt-3 text-lg text-muted-foreground text-pretty">
                        Marque a conta como fixa ou parcelada uma vez. Ela aparece logo abaixo da sobra, com o botão Paguei, e a parcela mostra quanto ainda falta.
                    </p>
                    {/* O bloco "Falta pagar" do app, com contas que não aparecem no herói (crítica de 2026-12-05). */}
                    <div aria-hidden className="mt-8 rounded-lg border bg-card p-4">
                        <p className="font-bold">Falta pagar</p>
                        <ul className="mt-2 divide-y">
                            {[['Celular', 'R$ 45,00 · vence amanhã', 'text-warning'], ['Fogão', 'R$ 219,00 · parcela 4 de 12, faltam R$\u00a01.971,00', 'text-muted-foreground']].map(([name, when, tone]) => (
                                <li key={name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 last:pb-0">
                                    <span className="min-w-[9rem] flex-1"><span className="block font-semibold">{name}</span><span className={`text-sm font-semibold ${tone}`}>{when}</span></span>
                                    <span className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-success/50 bg-success/10 px-4 font-semibold text-success"><Check className="size-4" />Paguei</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="w-full lg:col-span-6 lg:col-start-7">
                    <ChecklistAmico className="h-auto w-full" />
                </div>
            </div>
        </Section>
    )
}

const QUESTIONS = [
    ['Quanto custa?', 'Nada. O app é grátis, não tem propaganda e não vende dados. O código é aberto no GitHub.'],
    ['Precisa de internet?', 'Só na primeira visita. Depois, ele abre e anota sem sinal, e dá para pôr na tela inicial do celular.'],
    ['Pede CPF ou dados do banco?', 'Não. Para entrar, basta e-mail ou Google. Também dá para usar sem conta, só neste aparelho.'],
    ['Onde ficam os meus lançamentos?', 'No seu aparelho. Na cópia automática, eles saem trancados com uma chave que só os seus aparelhos têm.'],
    ['O app liga ou manda mensagem?', 'Nunca. O Budget App não liga, não manda WhatsApp e não pede código, senha ou PIN. Se alguém pedir, é golpe.'],
    ['Dá para ler com letra grande?', 'Sim: são três tamanhos de letra e tela escura, e todo botão tem o nome escrito.']
]

function Questions() {
    return (
        <Section id="perguntas" label="Perguntas" className="bg-muted">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-5">
                    <h2 className="titulo text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-balance">Perguntas sobre o app</h2>
                    <p className="mt-3 text-lg text-muted-foreground text-pretty">
                        Quem faz o app e onde ficam os dados:{' '}
                        <a className="vitrine-link font-semibold text-foreground" href={href('/quem-responde')} onClick={go('/quem-responde')}>quem responde pelo Budget App</a>.
                    </p>
                </div>
                <dl className="divide-y border-y lg:col-span-6 lg:col-start-7">
                    {QUESTIONS.map(([question, answer]) => (
                        <div key={question} className="py-4">
                            <dt className="text-lg font-bold">{question}</dt>
                            <dd className="mt-1 text-muted-foreground text-pretty">{answer}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    )
}

function Closing({ signedIn }) {
    const links = [
        ['/privacidade', 'Privacidade'], ['/termos', 'Termos'], ['/quem-responde', 'Quem responde']
    ]
    return (
        <footer id="contato" className="vitrine-escuro closing bg-rodape pt-24 pb-10 text-rodape-foreground lg:pt-[120px] lg:pb-[72px]">
            <Wrap className="flex flex-col gap-24">
                <div>
                    <h2 className="titulo max-w-4xl text-[clamp(2.25rem,6.5vw,5rem)] leading-[1.02] text-balance">Comece pelo quanto entra neste mês</h2>
                    <p className="mt-4 max-w-xl text-lg opacity-85 text-pretty">Crie a conta com o Google ou com e-mail e diga quanto entra. Depois, é anotar os gastos.</p>
                    <Button asChild size="lg" className="group mt-10 h-auto min-h-20 w-full justify-between px-6 text-xl md:px-10 md:text-3xl">
                        <a href={href(signedIn ? '/dashboard' : '/entrar?modo=criar')} onClick={go(signedIn ? '/dashboard' : '/entrar?modo=criar')}>
                            {signedIn ? 'Abrir o app' : 'Criar conta grátis'}
                            <ArrowRight className="size-7 transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden />
                        </a>
                    </Button>
                    {!signedIn && (
                        <p className="mt-4 text-lg opacity-85">
                            Já tem conta? <a href={href('/entrar')} onClick={go('/entrar')} className="vitrine-link inline-flex min-h-11 items-center font-semibold">Entrar</a>
                        </p>
                    )}
                </div>
                <div className="space-y-4 border-t border-rodape-foreground/20 pt-6">
                    <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-1">
                        {links.map(([path, label]) => (
                            <a key={path} className="vitrine-link inline-flex min-h-11 items-center font-semibold" href={href(path)} onClick={go(path)}>{label}</a>
                        ))}
                        <a className="vitrine-link inline-flex min-h-11 items-center font-semibold" href={REPO_URL} target="_blank" rel="noreferrer">Código no GitHub</a>
                    </nav>
                    <p className="text-sm opacity-85">
                        © {new Date().getFullYear()} Budget App · projeto independente de Luanderson Arlindo, de Lagoa de Itaenga-PE ·{' '}
                        {/* Atribuição exigida pelos termos da Freepik para a ilustração Amico. */}
                        <a className="underline" href="https://storyset.com/amico" target="_blank" rel="noreferrer">Ilustração Amico por Storyset</a>
                    </p>
                </div>
            </Wrap>
        </footer>
    )
}

function Showcase() {
    const { data: session } = authClient.useSession()
    // "Abrir o app" para quem já entrou na conta ou já tem lançamentos neste aparelho. Os números do
    // exemplo não contam: quem está no exemplo ainda vê "Criar conta grátis" e volta ao exemplo.
    const signedIn = Boolean(session?.user) || (hasUserData() && !inDemo())

    return (
        <>
            <Header signedIn={signedIn} />
            <main id="conteudo" tabIndex={-1} className="outline-none">
                <Hero signedIn={signedIn} />
                <MonthSection />
                <BusinessSection />
                <BillsSection />
                <Questions />
            </main>
            <Closing signedIn={signedIn} />
        </>
    )
}

export default Showcase
