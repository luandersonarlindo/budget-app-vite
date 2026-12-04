// PIN para abrir o site e "Sair rápido" (RF-36), para celular compartilhado.
// O PIN fica só como hash (PBKDF2 com sal). Ele impede que alguém abra o site no aparelho;
// não criptografa os dados guardados no navegador.
import { canEncrypt } from './backupCrypto'

const PIN_KEY = 'pinLock'
const EXIT_KEY = 'quickExitEnabled'
const UNLOCK_KEY = 'pinUnlocked'
const FAIL_KEY = 'pinFails'
const RELOCK_KEY = 'pinRelockAfter'
const HIDDEN_KEY = 'pinHiddenAt'
const ITERATIONS = 150000
export const QUICK_EXIT_URL = 'https://www.google.com/search?q=previs%C3%A3o+do+tempo'

function toHex(bytes) {
    return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function fromHex(hex) {
    return Uint8Array.from(hex.match(/.{2}/g).map((byte) => parseInt(byte, 16)))
}

async function hashPin(pin, salt) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits'])
    return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, material, 256))
}

export function pinSupported() {
    return canEncrypt()
}

export function validPin(pin) {
    return /^\d{4,6}$/.test(String(pin || ''))
}

function readLock() {
    try {
        const value = JSON.parse(localStorage.getItem(PIN_KEY) || 'null')
        return value?.hash && value?.salt ? value : null
    } catch {
        return null
    }
}

export function hasPin() {
    return Boolean(readLock())
}

export async function setPin(pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16))
    localStorage.setItem(PIN_KEY, JSON.stringify({ salt: toHex(salt), hash: await hashPin(pin, salt) }))
    markUnlocked()
}

export async function checkPin(pin) {
    const lock = readLock()
    if (!lock) return true
    return (await hashPin(String(pin), fromHex(lock.salt))) === lock.hash
}

export function removePin() {
    localStorage.removeItem(PIN_KEY)
    sessionStorage.removeItem(UNLOCK_KEY)
    sessionStorage.removeItem(HIDDEN_KEY)
}

// Trancar de novo ao voltar para o app (RF-52, simulação 4 da série 2): quem sai para o
// WhatsApp e deixa o celular na mão de outra pessoa não deixa o app aberto.
export const RELOCK_OPTIONS = [
    { value: 0, label: 'Na hora, sempre que eu sair do app' },
    { value: 60000, label: 'Depois de 1 minuto fora do app' },
    { value: 300000, label: 'Depois de 5 minutos fora do app' }
]
const DEFAULT_RELOCK = 60000

export function readRelockDelay() {
    try {
        const value = Number(localStorage.getItem(RELOCK_KEY))
        return localStorage.getItem(RELOCK_KEY) !== null && RELOCK_OPTIONS.some((option) => option.value === value) ? value : DEFAULT_RELOCK
    } catch {
        return DEFAULT_RELOCK
    }
}

export function setRelockDelay(value) {
    localStorage.setItem(RELOCK_KEY, String(value))
}

// A página saiu da tela (outro app, tela bloqueada, outra aba): anota a hora da primeira saída.
// Não sobrescreve: se o navegador recarregar a aba ao voltar, a contagem começa de quando saiu.
export function markHidden(now = Date.now()) {
    try {
        if (hasPin() && !sessionStorage.getItem(HIDDEN_KEY)) sessionStorage.setItem(HIDDEN_KEY, String(now))
    } catch {
        // sem armazenamento: o PIN é pedido de novo ao reabrir o navegador
    }
}

export function clearHidden() {
    try {
        sessionStorage.removeItem(HIDDEN_KEY)
    } catch {
        // nada a fazer
    }
}

// Ficou fora da tela pelo tempo escolhido (ou mais): tranca.
export function shouldRelock(now = Date.now()) {
    try {
        if (!hasPin()) return false
        const hiddenAt = Number(sessionStorage.getItem(HIDDEN_KEY))
        return hiddenAt > 0 && now - hiddenAt >= readRelockDelay()
    } catch {
        return false
    }
}

// Destravado vale só para esta aba aberta: fechou o navegador, pede de novo.
// Também pede de novo se a aba ficou fora da tela pelo tempo escolhido (RF-52).
export function isUnlocked() {
    try {
        return !hasPin() || (sessionStorage.getItem(UNLOCK_KEY) === '1' && !shouldRelock())
    } catch {
        return !hasPin()
    }
}

export function markUnlocked() {
    try {
        sessionStorage.setItem(UNLOCK_KEY, '1')
        sessionStorage.removeItem(HIDDEN_KEY)
        localStorage.removeItem(FAIL_KEY)
    } catch {
        // sem armazenamento: pede o PIN de novo na próxima vez
    }
}

export function lockNow() {
    try {
        sessionStorage.removeItem(UNLOCK_KEY)
    } catch {
        // nada a fazer
    }
}

// Depois de 5 erros, espera 30 segundos a cada novo erro.
export function readFails() {
    try {
        const value = JSON.parse(localStorage.getItem(FAIL_KEY) || 'null')
        return { count: Number(value?.count) || 0, until: Number(value?.until) || 0 }
    } catch {
        return { count: 0, until: 0 }
    }
}

export function registerFail(now = Date.now()) {
    const { count } = readFails()
    const next = { count: count + 1, until: count + 1 >= 5 ? now + 30000 : 0 }
    localStorage.setItem(FAIL_KEY, JSON.stringify(next))
    return next
}

export function quickExitEnabled() {
    try {
        return hasPin() || localStorage.getItem(EXIT_KEY) === '1'
    } catch {
        return false
    }
}

export function setQuickExitEnabled(enabled) {
    if (enabled) localStorage.setItem(EXIT_KEY, '1')
    else localStorage.removeItem(EXIT_KEY)
}

// Troca a página por uma busca comum, sem deixar o site no "voltar" desta aba, e trava com o PIN.
export function quickExit() {
    lockNow()
    window.location.replace(QUICK_EXIT_URL)
}
