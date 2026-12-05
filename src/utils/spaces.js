// Uso compartilhado no aparelho (passo 8: RF-44 a RF-48): conversa com /api/spaces e guarda, aqui,
// a lista de espaços e os gastos divididos da casa para mostrar sem internet.
// - Casa: cada pessoa sobe só os próprios gastos marcados como "Dividido" (sharing.myEntries).
// - Negócio (dono e sócio): os períodos e os ajustes sobem inteiros, com a mesma regra da cópia
//   (planSync); cada mudança vira uma linha no histórico, que ninguém apaga (RF-46).
// - Caixa: só manda vendas trancadas; quem tem o negócio as recebe na próxima sincronização.
import { labsOn } from './features'
import { useEffect, useState } from 'react'
import { applySales, buildHomeDoc, businessChanges, inviteLink, mergePeriods, myEntries, sameEntries } from './sharing'
import { newInboxKeys, newSpaceKey, openInbox, openKey, sealForInbox, sealKey } from './spaceCrypto'
import { decryptVault, encryptVault, fingerprint, loadLocalKey, newDeviceCode, normalizeCode, unwrapDataKey, wrapDataKey } from './vaultCrypto'
import { planSync } from './sync'
import { SETTINGS_KEY, mergeSettings, normalizeSettings } from './businessSettings'
import { notifyDataReplaced } from './dataEvents'
import { newId } from './id'
import { formatCurrency } from './formatters'

export const SPACES_KEY = 'sharedSpaces'
export const HOME_KEY = 'sharedHome'
export const SPACE_SYNC_KEY = 'spaceSync'
export const CASHIER_KEY = 'caixaSent'
export const PENDING_INVITE_KEY = 'pendingInvite'
export const SHARING_KEYS = [SPACES_KEY, HOME_KEY, SPACE_SYNC_KEY, CASHIER_KEY, PENDING_INVITE_KEY]
const EVENT = 'shared-spaces-changed'

const readJSON = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback
    } catch {
        return fallback
    }
}
const writeJSON = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value))
    window.dispatchEvent(new Event(EVENT))
}

async function api(path, init = {}) {
    const response = await fetch(`/api${path}`, { credentials: 'same-origin', ...init, headers: { 'Content-Type': 'application/json', ...(init.headers || {}) } })
    if (!response.ok && response.status !== 304) {
        const message = (await response.json().catch(() => null))?.error
        const error = new Error(message || 'Sem conexão agora. Tente de novo em instantes.')
        error.status = response.status
        throw error
    }
    if (response.status === 204) return null
    return response.json().catch(() => null)
}

// ---- o que a tela lê ----
// Congelado em 2026-12-05 (docs/analise-essencia.md): só aparece com "Recursos em teste" ligado,
// para quem já divide algo ou para quem abriu um convite.
export function sharingVisible(list = readSpaces()) {
    return labsOn() || list.length > 0 || Boolean(readPendingInvite())
}

export function readSpaces() {
    return readJSON(SPACES_KEY, [])
}

export function homeSpace(list = readSpaces()) {
    return list.find((space) => space.kind === 'casa' && space.role !== 'caixa') || null
}

export function businessSpace(list = readSpaces()) {
    return list.find((space) => space.kind === 'negocio' && !['caixa', 'contador'].includes(space.role)) || null
}

export function cashierSpaces(list = readSpaces()) {
    return list.filter((space) => space.role === 'caixa')
}

// RF-50: negócios de outras pessoas que esta conta só lê.
export function accountantSpaces(list = readSpaces()) {
    return list.filter((space) => space.role === 'contador')
}

export function readHomeEntries() {
    const home = homeSpace()
    const cache = readJSON(HOME_KEY, null)
    return home && cache?.spaceId === home.id ? cache.entries || [] : []
}

export function useSpaces() {
    const [state, setState] = useState(() => ({ list: readSpaces(), home: readHomeEntries() }))
    useEffect(() => {
        const update = () => setState({ list: readSpaces(), home: readHomeEntries() })
        window.addEventListener(EVENT, update)
        window.addEventListener('storage', update)
        return () => {
            window.removeEventListener(EVENT, update)
            window.removeEventListener('storage', update)
        }
    }, [])
    return state
}

// ---- convite guardado até a pessoa entrar na conta ----
export function savePendingInvite(invite) {
    if (invite) writeJSON(PENDING_INVITE_KEY, { ...invite, savedAt: Date.now() })
}

export function readPendingInvite() {
    const invite = readJSON(PENDING_INVITE_KEY, null)
    if (!invite || Date.now() - (invite.savedAt || 0) > 7 * 86400000) return null
    return invite
}

export function clearPendingInvite() {
    localStorage.removeItem(PENDING_INVITE_KEY)
    window.dispatchEvent(new Event(EVENT))
}

// ---- chaves ----
const keyCache = new Map()

async function myDataKey(userId) {
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) {
        const error = new Error('Para dividir, ligue antes a cópia na conta, em "Minha conta".')
        error.code = 'NO_VAULT'
        throw error
    }
    return local.dataKey
}

async function spaceKeyOf(userId, space) {
    if (keyCache.has(space.id)) return keyCache.get(space.id)
    if (!space.wrappedKey) throw new Error('Este aparelho não tem a chave do espaço.')
    const key = await openKey(await myDataKey(userId), space.wrappedKey)
    keyCache.set(space.id, key)
    return key
}

export async function fetchSpaces() {
    const { spaces } = await api('/spaces')
    writeJSON(SPACES_KEY, spaces)
    return spaces
}

// ---- criar, convidar, entrar, sair ----
export async function createSpace(userId, kind, displayName) {
    const dataKey = await myDataKey(userId)
    const spaceKey = await newSpaceKey()
    const inbox = kind === 'negocio' ? await newInboxKeys() : null
    const { id } = await api('/spaces', {
        method: 'POST',
        body: JSON.stringify({ kind, displayName, wrappedKey: await sealKey(dataKey, spaceKey), ...(inbox ? { publicKey: inbox.publicKey } : {}) })
    })
    keyCache.set(id, spaceKey)
    const doc = kind === 'casa' ? { entries: [] } : { ...businessLocal(), inboxKey: inbox.privateKey }
    const sent = await api(`/spaces/${id}/data`, { method: 'PUT', body: JSON.stringify({ version: 0, ...(await encryptVault(spaceKey, doc)) }) })
    if (kind === 'negocio') {
        setSpaceState(id, { version: sent.version, syncedHash: await fingerprint(businessLocal()) })
        await appendLog(spaceKey, id, [{ text: 'começou a dividir o negócio' }])
    }
    await fetchSpaces()
    return id
}

export async function createInvite(userId, space, role) {
    if (role === 'caixa') {
        const { id } = await api(`/spaces/${space.id}/invites`, { method: 'POST', body: JSON.stringify({ role }) })
        return inviteLink(window.location.origin, id, null)
    }
    const code = newDeviceCode()
    const wrap = await wrapDataKey(await spaceKeyOf(userId, space), code)
    const { id } = await api(`/spaces/${space.id}/invites`, { method: 'POST', body: JSON.stringify({ role, ...wrap }) })
    return inviteLink(window.location.origin, id, normalizeCode(code))
}

export async function readInvite(inviteId) {
    return api(`/invites/${inviteId}`)
}

export async function acceptInvite(userId, { id, code }, displayName) {
    const invite = await readInvite(id)
    let wrappedKey
    if (invite.role !== 'caixa') {
        if (!code) throw new Error('O link do convite veio incompleto. Peça para mandarem de novo.')
        const dataKey = await myDataKey(userId)
        const spaceKey = await unwrapDataKey({ salt: invite.salt, wrappedKey: invite.wrappedKey }, code)
        wrappedKey = await sealKey(dataKey, spaceKey)
        keyCache.set(invite.spaceId, spaceKey)
    }
    await api(`/invites/${id}/accept`, { method: 'POST', body: JSON.stringify({ displayName, ...(wrappedKey ? { wrappedKey } : {}) }) })
    clearPendingInvite()
    await fetchSpaces()
    return invite
}

export async function listMembers(spaceId) {
    return (await api(`/spaces/${spaceId}/members`)).members
}

// Sair não avisa ninguém. Os lançamentos que você já tem neste aparelho continuam aqui.
export async function leaveSpace(userId, space) {
    await api(`/spaces/${space.id}/members/${encodeURIComponent(userId)}`, { method: 'DELETE' })
    forgetSpace(space.id)
    await fetchSpaces()
}

export async function removePerson(space, memberId) {
    await api(`/spaces/${space.id}/members/${encodeURIComponent(memberId)}`, { method: 'DELETE' })
}

export async function deleteSpace(space) {
    await api(`/spaces/${space.id}`, { method: 'DELETE' })
    forgetSpace(space.id)
    await fetchSpaces()
}

function forgetSpace(spaceId) {
    keyCache.delete(spaceId)
    const state = readJSON(SPACE_SYNC_KEY, {})
    delete state[spaceId]
    localStorage.setItem(SPACE_SYNC_KEY, JSON.stringify(state))
    if (readJSON(HOME_KEY, null)?.spaceId === spaceId) localStorage.removeItem(HOME_KEY)
}

// ---- caixa ----
export async function sendSale(space, sale) {
    const full = { id: newId(), ...sale, byName: space.myName }
    await api(`/spaces/${space.id}/inbox`, { method: 'POST', body: JSON.stringify({ payload: await sealForInbox(space.publicKey, full) }) })
    const sent = readJSON(CASHIER_KEY, []).filter((item) => item.date === sale.date)
    writeJSON(CASHIER_KEY, [...sent, { id: full.id, spaceId: space.id, value: full.value, description: full.description, payment: full.payment, date: full.date }])
    return full
}

export function readCashierSent(spaceId, date) {
    return readJSON(CASHIER_KEY, []).filter((item) => item.spaceId === spaceId && item.date === date)
}

// ---- histórico (RF-46) ----
async function appendLog(spaceKey, spaceId, items) {
    if (items.length === 0) return
    for (let start = 0; start < items.length; start += 50) {
        const entries = await Promise.all(items.slice(start, start + 50).map((item) => encryptVault(spaceKey, item)))
        await api(`/spaces/${spaceId}/log`, { method: 'POST', body: JSON.stringify({ entries }) })
    }
}

export async function readHistory(userId, space) {
    const key = await spaceKeyOf(userId, space)
    const [{ entries }, members] = await Promise.all([api(`/spaces/${space.id}/log`), listMembers(space.id)])
    const names = new Map(members.map((member) => [member.userId, member.name]))
    return Promise.all(entries.map(async (entry) => {
        try {
            const item = await decryptVault(key, entry)
            return { id: entry.id, at: entry.at, who: item.who || names.get(entry.userId) || 'Alguém que saiu', text: String(item.text || '') }
        } catch {
            return { id: entry.id, at: entry.at, who: names.get(entry.userId) || 'Alguém', text: '(linha que não deu para abrir)' }
        }
    }))
}

// ---- sincronizar ----
function setSpaceState(spaceId, patch) {
    const state = readJSON(SPACE_SYNC_KEY, {})
    state[spaceId] = { ...(state[spaceId] || {}), ...patch }
    localStorage.setItem(SPACE_SYNC_KEY, JSON.stringify(state))
}

function businessLocal() {
    return { businessPeriods: readJSON('businessPeriods', []), [SETTINGS_KEY]: normalizeSettings(readJSON(SETTINGS_KEY, {})) }
}

function writeBusinessLocal(data) {
    localStorage.setItem('businessPeriods', JSON.stringify(Array.isArray(data.businessPeriods) ? data.businessPeriods : []))
    if (data[SETTINGS_KEY]) localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(data[SETTINGS_KEY])))
    notifyDataReplaced()
}

async function getDoc(spaceKey, spaceId) {
    const remote = await api(`/spaces/${spaceId}/data`)
    return { version: remote?.version || 0, doc: remote?.ciphertext ? await decryptVault(spaceKey, remote) : null }
}

async function putDoc(spaceKey, spaceId, version, doc) {
    try {
        const sent = await api(`/spaces/${spaceId}/data`, { method: 'PUT', body: JSON.stringify({ version, ...(await encryptVault(spaceKey, doc)) }) })
        return { ok: true, version: sent.version }
    } catch (error) {
        if (error.status === 409) return { ok: false }
        throw error
    }
}

async function syncHome(userId, space, spaceKey) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
        const { version, doc } = await getDoc(spaceKey, space.id)
        const next = buildHomeDoc(doc, myEntries(readJSON('budgets', []), space.id, userId, space.myName), userId)
        if (!sameEntries(next.entries, [...(doc?.entries || [])].sort((a, b) => String(a.id).localeCompare(String(b.id))))) {
            const sent = await putDoc(spaceKey, space.id, version, next)
            if (!sent.ok) continue
        }
        writeJSON(HOME_KEY, { spaceId: space.id, entries: next.entries })
        return
    }
}

async function syncBusiness(userId, space, spaceKey) {
    let { version, doc } = await getDoc(spaceKey, space.id)
    const log = []
    let arrived = []

    // Vendas do caixa que chegaram: entram no período mais recente e saem da fila.
    if (doc?.inboxKey) {
        const { entries } = await api(`/spaces/${space.id}/inbox`)
        if (entries.length > 0) {
            const sales = []
            for (const entry of entries) {
                try {
                    sales.push(await openInbox(doc.inboxKey, entry.payload))
                } catch {
                    // venda que não abre: sai da fila do mesmo jeito
                }
            }
            const local = businessLocal()
            const result = applySales(local.businessPeriods, sales)
            arrived = sales
            if (result.added.length > 0) {
                writeBusinessLocal({ ...local, businessPeriods: result.periods })
                result.added.forEach((income) => log.push({ who: `${income.cashier || 'Caixa'} (caixa)`, text: `lançou a venda "${income.description}" (${formatCurrency(income.value)}) em ${result.periodName}` }))
            }
            await api(`/spaces/${space.id}/inbox/clear`, { method: 'POST', body: JSON.stringify({ ids: entries.map((entry) => entry.id) }) })
        }
    }

    for (let attempt = 0; attempt < 2; attempt += 1) {
        const state = readJSON(SPACE_SYNC_KEY, {})[space.id] || {}
        const local = businessLocal()
        const localHash = await fingerprint(local)
        const action = planSync({ localHash, syncedHash: state.syncedHash ?? null, localVersion: state.version || 0, remoteVersion: doc ? version : null })
        if (action === 'nothing') break
        if (action === 'replace') {
            const incoming = { businessPeriods: doc.businessPeriods || [], [SETTINGS_KEY]: doc[SETTINGS_KEY] }
            writeBusinessLocal(incoming)
            setSpaceState(space.id, { version, syncedHash: await fingerprint(businessLocal()) })
            break
        }
        const toSend = action === 'merge'
            ? { businessPeriods: mergePeriods(local.businessPeriods, doc.businessPeriods), [SETTINGS_KEY]: mergeSettings(local[SETTINGS_KEY], doc[SETTINGS_KEY]) }
            : local
        const shared = { businessPeriods: toSend.businessPeriods, [SETTINGS_KEY]: toSend[SETTINGS_KEY] }
        const sent = await putDoc(spaceKey, space.id, version, { ...shared, inboxKey: doc?.inboxKey })
        if (sent.ok) {
            if (action === 'merge') writeBusinessLocal(shared)
            // As vendas do caixa já foram para o histórico com o nome de quem vendeu: não entram de novo.
            const before = doc && arrived.length > 0 ? { ...doc, businessPeriods: applySales(doc.businessPeriods, arrived).periods } : doc
            businessChanges(before, shared).forEach((text) => log.push({ text }))
            setSpaceState(space.id, { version: sent.version, syncedHash: await fingerprint(businessLocal()) })
            break
        }
        ;({ version, doc } = await getDoc(spaceKey, space.id))
    }
    await appendLog(spaceKey, space.id, log)
}

let running = null

// Uma sincronização por vez no aparelho, mesmo com o app aberto em várias abas:
// duas ao mesmo tempo podiam ler o negócio vazio e subir "apagou o período".
export function syncSpaces(userId) {
    if (!running) {
        const run = () => doSyncSpaces(userId)
        const locked = typeof navigator !== 'undefined' && navigator.locks?.request
            ? navigator.locks.request('budget-app-spaces-sync', run)
            : run()
        running = locked.finally(() => { running = null })
    }
    return running
}

async function doSyncSpaces(userId) {
    const list = await fetchSpaces()
    if (list.length === 0) {
        localStorage.removeItem(HOME_KEY)
        return
    }
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) return
    for (const space of list) {
        if (['caixa', 'contador'].includes(space.role) || !space.wrappedKey) continue
        const key = await spaceKeyOf(userId, space)
        if (space.kind === 'casa') await syncHome(userId, space, key)
        else await syncBusiness(userId, space, key)
    }
}

// RF-50: o contador lê o negócio direto do servidor, sem juntar com o que ele anota no aparelho.
export async function readBusinessDoc(userId, space) {
    const key = await spaceKeyOf(userId, space)
    const { doc } = await getDoc(key, space.id)
    return { businessPeriods: doc?.businessPeriods || [], settings: doc?.[SETTINGS_KEY] || {} }
}
