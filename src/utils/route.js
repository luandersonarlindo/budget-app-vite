// Endereços do site, sem biblioteca de rotas (o app em si continua trocando de tela por estado):
//   /           a vitrine (sempre)
//   /entrar     entrar, criar conta, esqueci a senha, nova senha
//   /privacidade, /termos e /quem-responde  documentos públicos (LGPD, RNF-16), sem login
//   /dashboard  o app (exige login; ver components/auth/AuthGate.jsx)
//   /app e /conheca são endereços antigos: viram /dashboard e / (ver legacyRedirect).
// Tudo relativo ao BASE_URL (no GitHub Pages é /budget-app-vite/).
import { useEffect, useState } from 'react'

const BASE = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '')
const EVENT = 'budget-route'

export function currentPath(location = window.location) {
    let path = location.pathname
    if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length)
    path = `/${path.replace(/^\/+/, '').replace(/\/+$/, '')}`
    return path
}

export function href(path) {
    return `${BASE}${path}`
}

export function navigate(path, { replace = false } = {}) {
    const target = href(path)
    if (replace) window.history.replaceState(null, '', target)
    else window.history.pushState(null, '', target)
    window.dispatchEvent(new Event(EVENT))
    window.scrollTo?.(0, 0)
}

export function useRoute() {
    const [path, setPath] = useState(() => currentPath())
    useEffect(() => {
        const update = () => setPath(currentPath())
        window.addEventListener('popstate', update)
        window.addEventListener(EVENT, update)
        return () => {
            window.removeEventListener('popstate', update)
            window.removeEventListener(EVENT, update)
        }
    }, [])
    return path
}

// Quem abre uma página pública pelo menu do app volta para o app, e não para a vitrine.
const FROM_APP_KEY = 'legalFromApp'

export function markCameFromApp() {
    try {
        sessionStorage.setItem(FROM_APP_KEY, '1')
    } catch {
        // sem armazenamento: volta para a vitrine
    }
}

export function cameFromApp() {
    try {
        return sessionStorage.getItem(FROM_APP_KEY) === '1'
    } catch {
        return false
    }
}

// Endereços usados antes (e links de e-mail antigos, que voltavam para /?conta=...).
export function legacyRedirect(path, { hasAuthLink = false } = {}) {
    if (path === '/app') return '/dashboard'
    if (path === '/conheca') return '/'
    if (path === '/' && hasAuthLink) return '/dashboard'
    return null
}

// Qual tela mostrar.
export function resolveScreen(path, { oldSite = false } = {}) {
    if (oldSite) return 'app'
    if (path === '/') return 'showcase'
    if (path === '/entrar') return 'login'
    if (path === '/privacidade') return 'privacy'
    if (path === '/termos') return 'terms'
    if (path === '/quem-responde') return 'trust'
    return 'app'
}
