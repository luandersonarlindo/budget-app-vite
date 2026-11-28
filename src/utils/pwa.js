// Registro do service worker (public/sw.js) e do convite de instalação na tela inicial (RNF-01).

export function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return
    const dev = import.meta.env.DEV ? '?dev=1' : ''
    const url = `${import.meta.env.BASE_URL}sw.js${dev}`
    window.addEventListener('load', () => {
        navigator.serviceWorker.register(url, { scope: import.meta.env.BASE_URL }).catch(() => {
            // sem service worker o site continua funcionando, só não abre sem internet
        })
    })
}

// Android e computador: o navegador avisa que o site pode ser instalado (beforeinstallprompt).
// Guardamos o evento para abrir o pedido quando a pessoa tocar no botão.
let deferredPrompt = null
const listeners = new Set()

function notify() {
    listeners.forEach((listener) => listener(Boolean(deferredPrompt)))
}

export function listenInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault()
        deferredPrompt = event
        notify()
    })
    window.addEventListener('appinstalled', () => {
        deferredPrompt = null
        notify()
    })
}

export function canInstall() {
    return Boolean(deferredPrompt)
}

export function onInstallAvailability(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
}

// Devolve true se a pessoa aceitou instalar.
export async function promptInstall() {
    if (!deferredPrompt) return false
    const event = deferredPrompt
    deferredPrompt = null
    notify()
    await event.prompt()
    const choice = await event.userChoice
    return choice?.outcome === 'accepted'
}

export function isStandalone() {
    return navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches
}
