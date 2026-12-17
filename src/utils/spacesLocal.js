// Espaços divididos: o que fica no aparelho e se lê sem internet (a lista de espaços, o cache da casa,
// o convite guardado, o estado de sincronização). Não fala com a API nem com a criptografia.
import { useEffect, useState } from 'react'
import { labsOn } from './features'
import { SETTINGS_KEY, normalizeSettings } from './businessSettings'
import { notifyDataReplaced } from './dataEvents'
import { readJSON, writeJSON as storeJSON } from './storage'

export const SPACES_KEY = 'sharedSpaces'
export const HOME_KEY = 'sharedHome'
export const SPACE_SYNC_KEY = 'spaceSync'
export const CASHIER_KEY = 'caixaSent'
export const PENDING_INVITE_KEY = 'pendingInvite'
const EVENT = 'shared-spaces-changed'

// Grava e avisa quem escuta a mudança dos espaços.
export const writeJSON = (key, value) => {
    storeJSON(key, value)
    window.dispatchEvent(new Event(EVENT))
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

export function readCashierSent(spaceId, date) {
    return readJSON(CASHIER_KEY, []).filter((item) => item.spaceId === spaceId && item.date === date)
}

// ---- estado da sincronização ----
// ---- sincronizar ----
export function setSpaceState(spaceId, patch) {
    const state = readJSON(SPACE_SYNC_KEY, {})
    state[spaceId] = { ...(state[spaceId] || {}), ...patch }
    storeJSON(SPACE_SYNC_KEY, state)
}

export function businessLocal() {
    return { businessPeriods: readJSON('businessPeriods', []), [SETTINGS_KEY]: normalizeSettings(readJSON(SETTINGS_KEY, {})) }
}

export function writeBusinessLocal(data) {
    storeJSON('businessPeriods', Array.isArray(data.businessPeriods) ? data.businessPeriods : [])
    if (data[SETTINGS_KEY]) storeJSON(SETTINGS_KEY, normalizeSettings(data[SETTINGS_KEY]))
    notifyDataReplaced()
}
