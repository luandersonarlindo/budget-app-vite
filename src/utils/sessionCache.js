// O app exige login (decisão de 2026-11-28), mas continua abrindo sem internet:
// guardamos no aparelho quem foi a última pessoa confirmada pelo servidor. Isso só libera a TELA;
// a API continua exigindo a sessão de verdade (cookie) em toda chamada.
const KEY = 'authSessionCache'
const MAX_AGE_DAYS = 30
const DAY_MS = 24 * 60 * 60 * 1000

export function rememberSession(user, now = Date.now()) {
    if (!user?.id) return
    try {
        localStorage.setItem(KEY, JSON.stringify({ id: user.id, email: user.email, name: user.name, at: now }))
    } catch {
        // sem armazenamento: sem internet, vai pedir para entrar
    }
}

export function forgetSession() {
    try {
        localStorage.removeItem(KEY)
    } catch {
        // nada a apagar
    }
}

// A última sessão confirmada, se tiver menos de 30 dias.
export function cachedSession(now = Date.now()) {
    try {
        const value = JSON.parse(localStorage.getItem(KEY) || 'null')
        if (!value?.id || !(now - Number(value.at) < MAX_AGE_DAYS * DAY_MS)) return null
        return value
    } catch {
        return null
    }
}

// Decide o que fazer com o resultado da sessão:
// 'app' (entrou), 'offline' (sem resposta do servidor, mas já entrou aqui), 'login' (precisa entrar), 'wait'.
export function gateDecision({ isPending, user, error, online = true, cached = null }) {
    if (user) return 'app'
    if (isPending) return cached ? 'app' : 'wait'
    if ((error || !online) && cached) return 'offline'
    return 'login'
}
