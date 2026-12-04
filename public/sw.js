// Service worker do Budget App (RNF-01 e RF-30), sem dependências.
// - Guarda o site no aparelho para abrir sem internet depois do primeiro acesso.
// - Mostra os avisos de conta vencendo, DAS e fiado que a página deixou prontos no IndexedDB.
// Ao mudar a estratégia de cache, suba CACHE_VERSION para limpar o cache antigo.

const CACHE_VERSION = 'v2' // v2: /api fora do cache (login e cofre)
// ignoreVary: servidores como o do Vite mandam "Vary: Origin", e o <script crossorigin> manda Origin;
// sem isso o arquivo guardado não é encontrado e a tela fica branca sem internet.
const CACHE = `budget-app-${CACHE_VERSION}`
const SCOPE = self.registration.scope // ex.: https://.../budget-app-vite/
// Em desenvolvimento (sw.js?dev=1) não guardamos nada: o Vite precisa servir os arquivos sempre novos.
const DEV = new URL(self.location.href).searchParams.has('dev')
const SHELL = [SCOPE, `${SCOPE}index.html`, `${SCOPE}manifest.webmanifest`, `${SCOPE}icons/icon-192.png`]

// Guarda a página e os arquivos que ela carrega (JS e CSS com hash), lidos do próprio index.html,
// para o site abrir sem internet já depois da primeira visita.
async function precache() {
    const cache = await caches.open(CACHE)
    await cache.addAll(SHELL)
    const html = await (await cache.match(`${SCOPE}index.html`, { ignoreVary: true })).text()
    const assets = [...html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map((match) => new URL(match[1], SCOPE).href)
    await cache.addAll(assets)
}

self.addEventListener('install', (event) => {
    if (DEV) {
        self.skipWaiting()
        return
    }
    event.waitUntil(precache().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys()
        await Promise.all(keys.filter((key) => key.startsWith('budget-app-') && key !== CACHE).map((key) => caches.delete(key)))
        await self.clients.claim()
    })())
})

async function cacheFirst(request) {
    const cached = await caches.match(request, { ignoreVary: true })
    if (cached) return cached
    const response = await fetch(request)
    if (response.ok) (await caches.open(CACHE)).put(request, response.clone())
    return response
}

// Página e arquivos sem hash: tenta a internet (para pegar a versão nova) e cai no cache sem sinal.
async function networkFirst(request, fallbackUrl) {
    try {
        const response = await fetch(request)
        if (response.ok) (await caches.open(CACHE)).put(fallbackUrl || request, response.clone())
        return response
    } catch (error) {
        const cached = await caches.match(fallbackUrl || request, { ignoreVary: true })
        if (cached) return cached
        throw error
    }
}

// Depois de uma versão nova do site, apaga os JS e CSS que o index.html atual não usa mais.
async function pruneOldAssets() {
    const cache = await caches.open(CACHE)
    const page = await cache.match(`${SCOPE}index.html`, { ignoreVary: true })
    if (!page) return
    const html = await page.text()
    const requests = await cache.keys()
    await Promise.all(requests
        .filter((request) => request.url.includes('/assets/') && !html.includes(new URL(request.url).pathname.split('/').pop()))
        .map((request) => cache.delete(request)))
}

self.addEventListener('fetch', (event) => {
    if (DEV) return
    const { request } = event
    if (request.method !== 'GET') return
    const url = new URL(request.url)
    if (url.origin !== self.location.origin || !url.href.startsWith(SCOPE)) return
    // API (login, sessão, cofre) nunca passa pelo cache: sempre a resposta do servidor.
    if (url.href.startsWith(`${SCOPE}api/`) || url.href === `${SCOPE}api`) return

    if (request.mode === 'navigate') {
        event.respondWith(networkFirst(request, `${SCOPE}index.html`).then((response) => {
            event.waitUntil(pruneOldAssets())
            return response
        }))
    } else if (url.pathname.includes('/assets/')) {
        // Arquivos do build têm hash no nome: nunca mudam, então o cache vale.
        event.respondWith(cacheFirst(request))
    } else {
        event.respondWith(networkFirst(request))
    }
})

// ---- Avisos (RF-30) ----
// A página grava a lista em IndexedDB (src/utils/alerts.js); aqui só mostramos o que vale para hoje.

const DB_NAME = 'budget-app-alerts'

function openDb() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1)
        request.onupgradeneeded = () => {
            request.result.createObjectStore('alerts', { keyPath: 'id' })
            request.result.createObjectStore('shown', { keyPath: 'id' })
        }
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
    })
}

function all(db, store) {
    return new Promise((resolve, reject) => {
        const request = db.transaction(store).objectStore(store).getAll()
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
    })
}

function put(db, store, value) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction(store, 'readwrite')
        tx.objectStore(store).put(value)
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error)
    })
}

function todayISO() {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

async function showDueAlerts() {
    if (self.Notification?.permission !== 'granted') return
    const db = await openDb()
    const today = todayISO()
    const shown = new Set((await all(db, 'shown')).map((item) => item.id))
    const due = (await all(db, 'alerts')).filter((alert) => alert.from <= today && today <= alert.until && !shown.has(alert.id))
    for (const alert of due) {
        await self.registration.showNotification(alert.title, {
            body: alert.body,
            tag: alert.tag || alert.id,
            icon: `${SCOPE}icons/icon-192.png`,
            badge: `${SCOPE}icons/icon-192.png`,
            lang: 'pt-BR'
        })
        await put(db, 'shown', { id: alert.id, at: today })
    }
}

self.addEventListener('message', (event) => {
    if (event.data?.type === 'show-due-alerts') event.waitUntil(showDueAlerts())
})

// Chrome no Android, com o site instalado: o navegador acorda o service worker mais ou menos uma vez por dia.
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'budget-alerts') event.waitUntil(showDueAlerts())
})

self.addEventListener('notificationclick', (event) => {
    event.notification.close()
    event.waitUntil((async () => {
        const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
        const open = windows.find((client) => client.url.startsWith(SCOPE))
        if (open) return open.focus()
        return self.clients.openWindow(SCOPE)
    })())
})
