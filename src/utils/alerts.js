// Avisos no celular sem servidor (RF-30). A página monta a lista e grava no IndexedDB;
// o service worker (public/sw.js) mostra o que vale para hoje, ao abrir o site e,
// no Chrome do Android com o site instalado, cerca de uma vez por dia mesmo fechado.
import { formatCurrency } from './formatters'
import { formatDate } from './dates'
import { listReceivables, sumValues } from './receivables'
import { DAS_DAY, readDasPaid } from './das'

const ISO = /^\d{4}-\d{2}-\d{2}$/
const ENABLED_KEY = 'alertsEnabled'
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
export function buildAlerts({ budgets = [], businessPeriods = [], dasPaid = [] }, today) {
    const alerts = []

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

    // DAS do MEI: vence todo dia 20. Só para quem usa a parte do negócio.
    if (businessPeriods.length > 0) {
        const [year, month] = today.split('-').map(Number)
        ;[0, 1].forEach((plus) => {
            const due = toISO(new Date(year, month - 1 + plus, DAS_DAY))
            if (dasPaid.includes(due.slice(0, 7))) return
            alerts.push({
                id: `das-${due.slice(0, 7)}`,
                from: addDays(due, -2),
                until: due,
                title: 'O DAS do MEI vence dia 20',
                body: 'Pague pelo app do Simples Nacional ou pelo banco. Se já pagou, pode ignorar.'
            })
        })
        const thisMonth = today.slice(0, 7)
        if (!dasPaid.includes(thisMonth)) {
            const due = `${thisMonth}-${String(DAS_DAY).padStart(2, '0')}`
            alerts.push({
                id: `das-atrasado-${thisMonth}`,
                from: addDays(due, 1),
                until: addDays(due, 5),
                title: 'O DAS do MEI deste mês está atrasado',
                body: 'Quanto antes pagar, menor a multa. Se já pagou, marque "Já paguei" no Budget App.'
            })
        }
    }

    // Fiado: um resumo por semana, se houver algo a receber.
    const receivables = listReceivables(businessPeriods)
    if (receivables.length > 0) {
        const start = weekStart(today)
        const count = receivables.length
        alerts.push({
            id: `fiado-${start}`,
            from: start,
            until: addDays(start, 6),
            title: `Você tem ${formatCurrency(sumValues(receivables))} a receber`,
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
    return { budgets: read('budgets'), businessPeriods: read('businessPeriods'), dasPaid: readDasPaid() }
}

// Recalcula os avisos a partir dos dados salvos e pede ao service worker para mostrar os de hoje.
export async function refreshAlerts() {
    if (!alertsEnabled()) return
    try {
        const today = toISO(new Date())
        await saveAlerts(buildAlerts(readData(), today), today)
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
