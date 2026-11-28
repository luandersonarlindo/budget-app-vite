import { Component, Suspense, lazy } from 'react'
import App from './App'
import { hasUserData } from './utils/backup'
import { isOldSite } from './utils/address'
import { readAuthLink } from './utils/authClient'
import { isStandalone } from './utils/pwa'
import { resolveScreen, useRoute } from './utils/route'

// Vitrine e tela de entrar baixam só quando abertas: quem usa o app no dia a dia não paga por elas (RNF-08).
const Showcase = lazy(() => import('./components/showcase/Showcase'))
const LoginPage = lazy(() => import('./components/auth/LoginPage'))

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
    const screen = resolveScreen(path, {
        returning: hasUserData() || isStandalone(),
        oldSite: isOldSite(),
        hasAuthLink: Boolean(readAuthLink())
    })

    if (screen === 'app') return <App />
    return (
        <LoadFallback key={screen}>
            <Suspense fallback={<div className="min-h-svh" />}>
                {screen === 'login' ? <LoginPage /> : <Showcase />}
            </Suspense>
        </LoadFallback>
    )
}

export default Root
