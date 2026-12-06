import { Component, Suspense, lazy, useEffect } from 'react'
import App from './App'
import { isOldSite } from './utils/address'
import { inDemo, leaveDemo } from './utils/demo'
import { readAuthLink } from './utils/authClient'
import { legacyRedirect, navigate, resolveScreen, useRoute } from './utils/route'
import { parseInviteHash } from './utils/sharing'
import { savePendingInvite } from './utils/spaces'

// Convite para dividir (passo 8): o id do convite vem depois do # e fica no aparelho até a pessoa entrar na conta.
// O código não vem no link (D7, opção C): a pessoa o digita ao aceitar. Links antigos com o código ainda abrem.
// Sai do endereço na hora, para não ficar no histórico do navegador.
function takeInvite() {
    const invite = parseInviteHash(window.location.hash)
    if (!invite) return false
    savePendingInvite(invite)
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    return true
}
if (typeof window !== 'undefined') {
    takeInvite()
    // Com o app já aberto, o link só troca o #: abre de novo, já em "Minha conta", com o convite.
    window.addEventListener('hashchange', () => { if (takeInvite()) window.location.reload() })
}

// Vitrine e tela de entrar baixam só quando abertas: quem usa o app no dia a dia não paga por elas (RNF-08).
import AuthGate from './components/auth/AuthGate'
import { Toaster } from './components/ui/sonner'

const Showcase = lazy(() => import('./components/showcase/Showcase'))
const LoginPage = lazy(() => import('./components/auth/LoginPage'))
const PrivacyPage = lazy(() => import('./components/legal/PrivacyPage'))
const TermsPage = lazy(() => import('./components/legal/TermsPage'))
const TrustPage = lazy(() => import('./components/legal/TrustPage'))
const PAGES = { login: LoginPage, privacy: PrivacyPage, terms: TermsPage, trust: TrustPage, showcase: Showcase }

// Se a vitrine ou a tela de entrar não carregarem (sem internet na primeira visita, versão nova no ar),
// abre o app em vez de deixar a tela quebrada.
class LoadFallback extends Component {
    constructor(props) {
        super(props)
        this.state = { failed: false }
    }

    static getDerivedStateFromError() {
        return { failed: true }
    }

    componentDidCatch(error) {
        console.error('[root] não carregou a página; abrindo o app', error)
    }

    render() {
        return this.state.failed ? <App /> : this.props.children
    }
}

function Root() {
    const path = useRoute()
    const oldSite = isOldSite()
    const redirect = oldSite ? null : legacyRedirect(path, { hasAuthLink: Boolean(readAuthLink()) })
    const screen = resolveScreen(redirect || path, { oldSite })

    // Ao abrir a tela de entrar, o exemplo some: a conta nunca recebe os dados de mentira.
    useEffect(() => {
        if (screen === 'login') leaveDemo()
    }, [screen])

    // Troca o endereço antigo pelo novo mantendo a busca (?conta=..., ?tela=...).
    useEffect(() => {
        if (redirect) navigate(`${redirect}${window.location.search}`, { replace: true })
    }, [redirect])

    // O site antigo (GitHub Pages) não tem API: lá o app abre sem login.
    // Modo exemplo (RF-07): abre sem login, com dados de mentira que somem ao sair.
    if (screen === 'app' && !oldSite && inDemo()) return <><App demo /><Toaster /></>
    if (screen === 'app') return <>{oldSite ? <App /> : <AuthGate><App /></AuthGate>}<Toaster /></>
    return (
        <>
            <LoadFallback key={screen}>
                <Suspense fallback={<div className="min-h-svh" />}>
                    {(() => { const Page = PAGES[screen] || Showcase; return <Page /> })()}
                </Suspense>
            </LoadFallback>
            <Toaster />
        </>
    )
}

export default Root
