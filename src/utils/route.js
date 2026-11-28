// Endereços do site, sem biblioteca de rotas (o app em si continua trocando de tela por estado):
//   /         vitrine para quem chega pela primeira vez; quem já usa vai direto ao app
//   /entrar   entrar, criar conta, esqueci a senha, nova senha
//   /app      o app
//   /conheca  a vitrine, sempre (link do menu)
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

// Qual tela mostrar. returning = já usa o app neste aparelho (tem dados ou abriu pelo ícone instalado).
export function resolveScreen(path, { returning = false, oldSite = false, hasAuthLink = false } = {}) {
    if (oldSite) return 'app'
    if (path === '/entrar') return 'login'
    if (path === '/conheca') return 'showcase'
    if (path === '/app') return 'app'
    if (path === '/') return hasAuthLink || returning ? 'app' : 'showcase'
    return 'app'
}
