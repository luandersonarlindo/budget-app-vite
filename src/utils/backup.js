// Cópia de segurança completa (Orçamentos + Categorias + Negócio) num único arquivo.
// Os dados vivem só no localStorage; esta é a única proteção contra limpar o navegador
// ou trocar de aparelho (simulação 2026-11-17, recomendação #2).

import { mergeBackupData } from './importMerge'
import { encryptText } from './backupCrypto'
import { deliverFile } from './fileDelivery'
import { SETTINGS_KEY, normalizeSettings } from './businessSettings'
import { GOALS_KEY } from './goals'

const DATA_KEYS = ['budgets', 'categories', 'businessPeriods']
const LAST_BACKUP_KEY = 'lastBackupAt'
const SNOOZE_KEY = 'backupReminderSnoozedUntil'
const REMIND_AFTER_DAYS = 7
const SNOOZE_DAYS = 3
const DAY_MS = 24 * 60 * 60 * 1000

function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key)
        return raw ? JSON.parse(raw) : fallback
    } catch {
        return fallback
    }
}

export function hasUserData() {
    return readJSON('budgets', []).length > 0 || readJSON('businessPeriods', []).length > 0 || readJSON('goals', []).length > 0
}

export function buildBackup() {
    return {
        app: 'budget-app',
        version: 1,
        createdAt: new Date().toISOString(),
        data: {
            ...Object.fromEntries(DATA_KEYS.map((key) => [key, readJSON(key, [])])),
            // Ajustes do Negócio (DAS, MEI, maquininha). Cópias antigas não têm: tudo bem.
            [SETTINGS_KEY]: normalizeSettings(readJSON(SETTINGS_KEY, null)),
            // Metas (RF-17). Também opcional nas cópias antigas.
            [GOALS_KEY]: readJSON(GOALS_KEY, [])
        }
    }
}

function backupFileName(protectedCopy) {
    const now = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    return `budget-app-copia-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}${protectedCopy ? '-com-senha' : ''}.json`
}

// No celular abre o menu de compartilhar (WhatsApp, Drive, e-mail). No computador, baixa o arquivo.
// Retorna 'shared' ou 'downloaded', ou false se a pessoa cancelou o compartilhamento.
// Com senha, o arquivo vai criptografado (RF-35).
export async function saveBackup({ password } = {}) {
    const plain = JSON.stringify(buildBackup(), null, 2)
    const json = password ? await encryptText(plain, password) : plain
    const name = backupFileName(Boolean(password))
    const file = new File([json], name, { type: 'application/json' })

    const result = await deliverFile(file, { title: 'Cópia do Budget App' })
    if (result === 'cancelled') return false

    localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString())
    localStorage.removeItem(SNOOZE_KEY)
    return result
}

// Valida o arquivo antes de qualquer escrita. Lança erro com mensagem para mostrar ao usuário.
export function parseBackup(text) {
    let backup
    try {
        backup = JSON.parse(text)
    } catch {
        throw new Error('Esse arquivo não é uma cópia do Budget App.')
    }
    // Cópia antiga de um módulo só ("Salvar cópia dos meses" ou "dos períodos", que saíram em 2026-12-05):
    // só pode ser juntada, nunca trocar tudo, para não apagar o outro módulo.
    if (Array.isArray(backup)) {
        const key = backup.some((item) => Array.isArray(item?.incomes)) ? 'businessPeriods'
            : backup.some((item) => Array.isArray(item?.categories)) ? 'budgets' : null
        if (!key) throw new Error('Esse arquivo não é uma cópia do Budget App.')
        return { app: 'budget-app', partial: true, createdAt: null, data: { budgets: [], categories: [], businessPeriods: [], [key]: backup } }
    }
    if (backup?.app !== 'budget-app' || !backup.data || !DATA_KEYS.every((key) => Array.isArray(backup.data[key]))) {
        throw new Error('Esse arquivo não é uma cópia completa do Budget App. Use o botão "Salvar cópia de tudo" para gerar uma.')
    }
    return backup
}

// Substitui tudo pelo conteúdo da cópia. Quem chama recarrega a página depois.
export function restoreBackup(backup) {
    DATA_KEYS.forEach((key) => localStorage.setItem(key, JSON.stringify(backup.data[key])))
    if (backup.data[SETTINGS_KEY]) localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(backup.data[SETTINGS_KEY])))
    if (Array.isArray(backup.data[GOALS_KEY])) localStorage.setItem(GOALS_KEY, JSON.stringify(backup.data[GOALS_KEY]))
}

// Junta a cópia com o que já está no aparelho, lançamento por lançamento (RF-34).
// Serve para juntar o celular de duas pessoas. Devolve o resumo para mostrar. Quem chama recarrega.
export function mergeBackup(backup) {
    const current = { ...Object.fromEntries(DATA_KEYS.map((key) => [key, readJSON(key, [])])), [SETTINGS_KEY]: readJSON(SETTINGS_KEY, null), [GOALS_KEY]: readJSON(GOALS_KEY, []) }
    const { data, summary } = mergeBackupData(current, backup.data)
    DATA_KEYS.forEach((key) => localStorage.setItem(key, JSON.stringify(data[key])))
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(data[SETTINGS_KEY]))
    localStorage.setItem(GOALS_KEY, JSON.stringify(data[GOALS_KEY]))
    return summary
}

export function getLastBackupDate() {
    const value = localStorage.getItem(LAST_BACKUP_KEY)
    return value ? new Date(value) : null
}

// Estado do aviso: { visible, days } — days é null se nunca houve cópia.
export function getBackupReminder(now = Date.now()) {
    const last = getLastBackupDate()
    return {
        visible: shouldRemindBackup(now),
        days: last ? Math.floor((now - last.getTime()) / DAY_MS) : null
    }
}

// Com a cópia automática ligada neste aparelho (já copiou ao menos uma vez), o lembrete de arquivo não aparece:
// os dados não estão mais "só neste aparelho". O estado vem de utils/sync.js (chave 'syncState').
function autoCopyActive() {
    try {
        return Boolean(JSON.parse(localStorage.getItem('syncState') || 'null')?.lastSyncAt)
    } catch {
        return false
    }
}

export function shouldRemindBackup(now = Date.now()) {
    if (!hasUserData() || autoCopyActive()) return false

    const snoozedUntil = Number(localStorage.getItem(SNOOZE_KEY)) || 0
    if (now < snoozedUntil) return false

    const last = getLastBackupDate()
    return !last || now - last.getTime() > REMIND_AFTER_DAYS * DAY_MS
}

export function snoozeBackupReminder(now = Date.now()) {
    localStorage.setItem(SNOOZE_KEY, String(now + SNOOZE_DAYS * DAY_MS))
}

// Pede ao navegador para não apagar os dados sozinho quando faltar espaço.
// Não protege contra o usuário limpar o navegador. Falha em silêncio se não houver suporte.
export function requestPersistentStorage() {
    navigator.storage?.persist?.().catch(() => {})
}
