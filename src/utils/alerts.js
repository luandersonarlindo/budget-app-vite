// Avisos no celular sem servidor (RF-30). A página monta a lista e grava no IndexedDB;
// o service worker (public/sw.js) mostra o que vale para hoje, ao abrir o site e,
// no Chrome do Android com o site instalado, cerca de uma vez por dia mesmo fechado.
import { formatCurrency } from './formatters'
import { dasAlerts } from './das'
import { readSettings } from './businessSettings'
import { formatDate } from './dates'
import { listReceivables, sumRemaining } from './receivables'

const ISO = /^\d{4}-\d{2}-\d{2}$/
const ENABLED_KEY = 'alertsEnabled'
const DETAIL_KEY = 'alertsDetail'

// RF-53 (simulação 4 da série 2): o aviso aparece na tela bloqueada, então por padrão ele não diz
// o nome da conta nem o valor. Quem quiser os detalhes escolhe, vendo antes como fica.
export const NEUTRAL_ALERT = { title: 'Budget App', body: 'Você tem algo para ver no Budget App.' }

export function alertsDetailed() {
    try {
        return localStorage.getItem(DETAIL_KEY) === '1'
    } catch {
        return false
    }
}

export function setAlertsDetailed(detailed) {
    if (detailed) localStorage.setItem(DETAIL_KEY, '1')
    else localStorage.removeItem(DETAIL_KEY)
}

// Neutro: todos os avisos com o mesmo texto e a mesma etiqueta, para aparecer um só na tela.
export function neutralize(alerts) {
    return alerts.map((alert) => ({ ...alert, ...NEUTRAL_ALERT, tag: 'budget-app' }))
}
const DB_NAME = 'budget-app-alerts'

function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function addDays(iso, days) {
    const [year, month, day] = iso.split('-').map(Number)
    return toISO(new Date(year, month - 1, day + days))
}

// Segunda-feira da semana de `iso`.
function weekStart(iso) {
    const [year, month, day] = iso.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    date.setDate(date.getDate() - ((date.getDay() + 6) % 7))
    return toISO(date)
}

// Cada aviso tem um período (from..until) em que pode aparecer, e aparece uma vez só (pelo id).
export function buildAlerts({ budgets = [], businessPeriods = [], businessSettings = null }, today) {
    const alerts = []

    // DAS do MEI (RF-64): véspera, dia do vencimento e 3 dias de atraso.
    if (businessSettings) alerts.push(...dasAlerts(businessSettings, today, addDays, formatDate))

    // Contas pendentes com data: um aviso na véspera e no dia; se passar, um "atrasada" por 3 dias.
    budgets.forEach((budget) => {
        ;(budget.categories || []).forEach((category) => {
            ;(category.expenses || []).forEach((expense) => {
                if ((expense.status || 'pendente') !== 'pendente' || !ISO.test(expense.date || '')) return
                const due = expense.date
                if (due < addDays(today, -3) || due > addDays(today, 7)) return
                const value = formatCurrency(Number(expense.value) || 0)
                alerts.push({
                    id: `conta-${expense.id}-${due}`,
                    from: addDays(due, -1),
                    until: due,
                    title: `Conta vencendo: ${expense.description}`,
                    body: `${value}, vence em ${formatDate(due)}. Se já pagou, marque como paga no Budget App.`
                })
                alerts.push({
                    id: `atrasada-${expense.id}-${due}`,
                    from: addDays(due, 1),
                    until: addDays(due, 3),
                    title: `Conta atrasada: ${expense.description}`,
                    body: `${value}, venceu em ${formatDate(due)}. Se já pagou, marque como paga no Budget App.`
                })
            })
        })
    })

    // Fiado: um resumo por semana, se houver algo a receber.
    const receivables = listReceivables(businessPeriods)
    if (receivables.length > 0) {
        const start = weekStart(today)
        const count = receivables.length
        alerts.push({
            id: `fiado-${start}`,
            from: start,
            until: addDays(start, 6),
            title: `Você tem ${formatCurrency(sumRemaining(receivables))} a receber`,
            body: `${count} venda${count !== 1 ? 's' : ''} fiado. Abra o Budget App para cobrar pelo WhatsApp.`
        })
    }

    return alerts
}

export function alertsSupported() {
    return typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && 'indexedDB' in window
}

export function alertsEnabled() {
    try {
        return alertsSupported() && Notification.permission === 'granted' && localStorage.getItem(ENABLED_KEY) === '1'
    } catch {
        return false
    }
}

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

// Troca a lista inteira e esquece os "já mostrados" de mais de 30 dias.
async function saveAlerts(alerts, today) {
    const db = await openDb()
    await new Promise((resolve, reject) => {
        const tx = db.transaction(['alerts', 'shown'], 'readwrite')
        const store = tx.objectStore('alerts')
        store.clear()
        alerts.forEach((alert) => store.put(alert))
        const shown = tx.objectStore('shown')
        const old = addDays(today, -30)
        shown.getAll().onsuccess = (event) => {
            event.target.result.filter((item) => item.at < old).forEach((item) => shown.delete(item.id))
        }
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error)
    })
    db.close()
}

function readData() {
    const read = (key) => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || '[]')
            return Array.isArray(value) ? value : []
        } catch {
            return []
        }
    }
    return { budgets: read('budgets'), businessPeriods: read('businessPeriods'), businessSettings: readSettings() }
}

// Recalcula os avisos a partir dos dados salvos e pede ao service worker para mostrar os de hoje.
export async function refreshAlerts() {
    if (!alertsEnabled()) return
    try {
        const today = toISO(new Date())
        const alerts = buildAlerts(readData(), today)
        await saveAlerts(alertsDetailed() ? alerts : neutralize(alerts), today)
        const registration = await navigator.serviceWorker.ready
        registration.active?.postMessage({ type: 'show-due-alerts' })
    } catch {
        // sem IndexedDB ou sem service worker: os avisos simplesmente não aparecem
    }
}

async function registerPeriodicSync() {
    try {
        const registration = await navigator.serviceWorker.ready
        if (!('periodicSync' in registration)) return false
        const status = await navigator.permissions.query({ name: 'periodic-background-sync' })
        if (status.state !== 'granted') return false
        await registration.periodicSync.register('budget-alerts', { minInterval: 12 * 60 * 60 * 1000 })
        return true
    } catch {
        return false
    }
}

// Chamado pelo botão (o navegador só pede permissão a partir de um toque).
// Devolve 'granted', 'denied' ou 'unsupported'.
export async function enableAlerts() {
    if (!alertsSupported()) return 'unsupported'
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return 'denied'
    localStorage.setItem(ENABLED_KEY, '1')
    await registerPeriodicSync()
    await refreshAlerts()
    return 'granted'
}

export async function disableAlerts() {
    localStorage.removeItem(ENABLED_KEY)
    try {
        const registration = await navigator.serviceWorker.ready
        await registration.periodicSync?.unregister('budget-alerts')
        await saveAlerts([], toISO(new Date()))
    } catch {
        // nada a desfazer
    }
}

export async function backgroundAlertsAvailable() {
    return registerPeriodicSync()
}
