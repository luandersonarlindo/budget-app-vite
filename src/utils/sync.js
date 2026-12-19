// Cópia automática na conta (etapa 5): o cofre criptografado no servidor e os dados do aparelho.
//
// Regra para não ressuscitar o que foi apagado:
//   - nada mudou aqui desde a última cópia e o servidor tem versão nova -> SUBSTITUI pelos do servidor;
//   - mudou aqui e o servidor não mudou                                    -> ENVIA a versão daqui;
//   - mudou nos dois                                                        -> JUNTA lançamento por lançamento
//     (mergeBackupData, RF-34) e envia o resultado. Só aqui um apagado pode voltar.
//
// Os dados do aparelho ficam marcados com a conta dona (dataOwner): outra conta no mesmo aparelho
// não sincroniza nem mistura nada.
import { buildBackup } from './backup'
import { mergeBackupData } from './importMerge'
import { SETTINGS_KEY, normalizeSettings } from './businessSettings'
import { notifyDataReplaced } from './dataEvents'
import { readJSON, writeJSON } from './storage'
import {
    clearLocalKey, decryptVault, encryptVault, fingerprint, generateDataKey, loadLocalKey,
    newDeviceCode, newRecoveryCode, saveLocalKey, unwrapDataKey, wrapDataKey
} from './vaultCrypto'

const STATE_KEY = 'syncState'
const OWNER_KEY = 'dataOwner'
const OWNER_EMAIL_KEY = 'dataOwnerEmail'
const DATA_KEYS = ['budgets', 'categories', 'businessPeriods']

// ---- decisão (função pura, testada em sync.test.js) ----
// remoteVersion: null quando ainda não há cópia na conta.
export function planSync({ localHash, syncedHash, localVersion = 0, remoteVersion }) {
    const dirty = localHash !== syncedHash
    if (remoteVersion === null || remoteVersion === undefined) return 'push'
    if (remoteVersion === localVersion) return dirty ? 'push' : 'nothing'
    if (remoteVersion > localVersion) return dirty ? 'merge' : 'replace'
    return 'push' // o servidor voltou atrás (não deveria): reenviamos
}

// ---- estado no aparelho ----
export function readSyncState() {
    return readJSON(STATE_KEY, null) || {}
}

function writeSyncState(patch) {
    const next = { ...readSyncState(), ...patch }
    writeJSON(STATE_KEY, next)
    return next
}

export function dataOwner() {
    return localStorage.getItem(OWNER_KEY)
}

// E-mail da conta dona (guardado junto, para reconhecer a mesma pessoa se a conta ganhar outro ID).
export function dataOwnerEmail() {
    return localStorage.getItem(OWNER_EMAIL_KEY)
}

export function sameEmail(a, b) {
    return Boolean(a && b) && String(a).trim().toLowerCase() === String(b).trim().toLowerCase()
}

function localData() {
    return buildBackup().data
}

function writeLocalData(data) {
    DATA_KEYS.forEach((key) => writeJSON(key, Array.isArray(data?.[key]) ? data[key] : []))
    // Cópia antiga, sem os ajustes do Negócio: mantém os do aparelho.
    if (data?.[SETTINGS_KEY]) writeJSON(SETTINGS_KEY, normalizeSettings(data[SETTINGS_KEY]))
    notifyDataReplaced()
}

// ---- API ----
async function api(path, init = {}) {
    const response = await fetch(`/api${path}`, {
        credentials: 'same-origin',
        ...init,
        headers: { 'Content-Type': 'application/json', ...(init.headers || {}) }
    })
    return response
}

async function fetchVault(knownVersion) {
    const response = await api('/vault', { headers: knownVersion ? { 'If-None-Match': `"${knownVersion}"` } : {} })
    if (response.status === 204) return { exists: false }
    if (response.status === 304) return { exists: true, notModified: true, version: knownVersion }
    if (!response.ok) throw new Error(`vault ${response.status}`)
    const body = await response.json()
    return { exists: true, ...body }
}

async function sendVault(dataKey, data, expectedVersion) {
    const sealed = await encryptVault(dataKey, data)
    const response = await api('/vault', { method: 'PUT', body: JSON.stringify({ version: expectedVersion, ...sealed }) })
    if (response.status === 409) return { conflict: true, current: (await response.json()).current }
    if (!response.ok) throw new Error(`vault ${response.status}`)
    return { conflict: false, version: (await response.json()).version }
}

// ---- situação da cópia para a tela ----
// 'other-account' | 'needs-setup' | 'needs-unlock' | 'active'
export async function vaultStatus(userId) {
    const owner = dataOwner()
    if (owner && owner !== userId) return { status: 'other-account' }
    const local = await loadLocalKey()
    if (local && local.userId === userId) return { status: 'active' }
    const remote = await fetchVault(null)
    return { status: remote.exists ? 'needs-unlock' : 'needs-setup' }
}

// Primeiro aparelho: cria a chave e o código de recuperação, e sobe o que já está aqui (RF-42).
// Devolve o código, que a tela mostra uma vez só para a pessoa guardar.
export async function setupVault(userId) {
    // Se outro aparelho ligou a cópia enquanto esta tela estava aberta, criar outra chave trocaria o
    // código de recuperação e deixaria a cópia da conta sem abrir aqui.
    const remote = await fetchVault(null)
    if (remote.exists) {
        throw new Error('Esta conta já tem uma cópia, ligada em outro aparelho. Saia desta tela e volte: vai aparecer o campo para digitar o código.')
    }
    const dataKey = await generateDataKey()
    const recoveryCode = newRecoveryCode()
    const wrap = await wrapDataKey(dataKey, recoveryCode)
    const response = await api('/keys', { method: 'POST', body: JSON.stringify({ kind: 'recovery', label: 'Código de recuperação', ...wrap }) })
    if (!response.ok) throw new Error('Não foi possível guardar o código de recuperação. Tente de novo.')
    await saveLocalKey(userId, dataKey)
    localStorage.setItem(OWNER_KEY, userId)
    writeSyncState({ version: 0, syncedHash: null, lastSyncAt: null })
    await syncNow(userId)
    return recoveryCode
}

// Perdeu o código e nenhum aparelho tem a chave: apaga a cópia trancada da conta e liga uma nova com os
// lançamentos DESTE aparelho. Devolve o código novo (aparece uma vez só).
export async function restartVault(userId) {
    const response = await api('/vault', { method: 'DELETE' })
    if (!response.ok) throw new Error('Não foi possível recomeçar a cópia agora. Nada foi apagado. Tente de novo.')
    await clearLocalKey()
    localStorage.removeItem(STATE_KEY)
    return setupVault(userId)
}

// Novo código de recuperação (o anterior deixa de valer).
export async function renewRecoveryCode(userId) {
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) throw new Error('Este aparelho ainda não tem a chave da cópia.')
    const recoveryCode = newRecoveryCode()
    const wrap = await wrapDataKey(local.dataKey, recoveryCode)
    const response = await api('/keys', { method: 'POST', body: JSON.stringify({ kind: 'recovery', label: 'Código de recuperação', ...wrap }) })
    if (!response.ok) throw new Error('Não foi possível trocar o código. Tente de novo.')
    return recoveryCode
}

// Aparelho que já tem a chave gera um código temporário para outro aparelho (vale 15 minutos).
export async function createDeviceCode(userId) {
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) throw new Error('Este aparelho ainda não tem a chave da cópia.')
    const code = newDeviceCode()
    const wrap = await wrapDataKey(local.dataKey, code)
    const response = await api('/keys', { method: 'POST', body: JSON.stringify({ kind: 'device', label: 'Ligar outro aparelho', ...wrap }) })
    if (response.status === 429) throw new Error((await response.json()).error)
    if (!response.ok) throw new Error('Não foi possível criar o código. Tente de novo.')
    return code
}

// Pessoa de confiança (RF-43): um código guardado por outra pessoa (filho, filha), sem prazo.
// Ela não vê nada: só consegue ajudar a destravar a cópia num aparelho novo, dizendo o código.
export async function createTrustedCode(userId, personName) {
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) throw new Error('Este aparelho ainda não tem a chave da cópia.')
    const code = newRecoveryCode()
    const wrap = await wrapDataKey(local.dataKey, code)
    const response = await api('/keys', { method: 'POST', body: JSON.stringify({ kind: 'trusted', label: personName, ...wrap }) })
    if (response.status === 429) throw new Error((await response.json()).error)
    if (!response.ok) throw new Error('Não foi possível criar o código. Tente de novo.')
    return code
}

export async function listTrusted() {
    const response = await api('/keys')
    if (!response.ok) return []
    return (await response.json()).keys.filter((key) => key.kind === 'trusted')
}

export async function removeTrusted(id) {
    const response = await api(`/keys/${id}`, { method: 'DELETE' })
    if (!response.ok) throw new Error('Não foi possível remover agora.')
}

// Aparelho novo: destrava com o código de recuperação, o de outro aparelho ou o de uma pessoa de confiança.
// Antes, qualquer falha depois de o código conferir (guardar a chave, baixar a cópia) virava "Código errado
// ou vencido", e o código do outro aparelho já tinha sido apagado: a segunda tentativa falhava de verdade.
// Agora: só "não confere" diz que o código está errado; o código só é gasto depois de a chave abrir a cópia
// e ficar guardada aqui. Devolve 'ok' ou 'pending' (aparelho ligado, a cópia chega na próxima sincronização).
export async function unlockVault(userId, code) {
    const response = await api('/keys')
    if (!response.ok) throw new Error('Sem conexão com a conta. Tente de novo.')
    const { keys } = await response.json()
    if (!keys.length) {
        throw new Error('Esta conta não tem nenhum código ativo agora. No aparelho que já tem a cópia, toque em "Ligar outro aparelho" para criar um código novo.')
    }

    let found = null
    for (const wrap of keys) {
        try {
            found = { wrap, dataKey: await unwrapDataKey(wrap, code) }
            break
        } catch {
            // não é este embrulho: tenta o próximo
        }
    }
    if (!found) {
        throw new Error('Esse código não confere. Digite de novo, com os traços. Se ele veio de outro aparelho, confira se é da mesma conta (o mesmo e-mail) e se tem menos de 15 minutos.')
    }

    // A chave tem de abrir a cópia que está na conta antes de o código ser gasto.
    const remote = await fetchVault(null).catch(() => null)
    if (!remote) throw new Error('Sem conexão com a conta. Tente de novo: o código continua valendo.')
    if (remote.exists) {
        try {
            await decryptVault(found.dataKey, remote)
        } catch {
            throw new Error('O código confere, mas a cópia da conta foi trancada por outro aparelho com outra chave. No aparelho em que a cópia está em dia, toque em "Ligar outro aparelho" e use o código novo.')
        }
    }

    try {
        await saveLocalKey(userId, found.dataKey)
    } catch {
        throw new Error('Este navegador não deixou guardar a chave (aba anônima ou navegador aberto dentro de outro app?). Abra o app no navegador do aparelho e tente de novo: o código continua valendo.')
    }
    localStorage.setItem(OWNER_KEY, userId)
    writeSyncState({ version: 0, syncedHash: null, lastSyncAt: null })
    if (found.wrap.kind === 'device') await api(`/keys/${found.wrap.id}`, { method: 'DELETE' }).catch(() => {})
    else await api(`/keys/${found.wrap.id}/used`, { method: 'POST' }).catch(() => {})

    try {
        await syncNow(userId)
        return 'ok'
    } catch {
        return 'pending'
    }
}

// Aparelho passa a ser de uma conta: a primeira que entrar nele fica dona dos lançamentos daqui.
export function claimDevice(userId, email) {
    if (dataOwner()) return
    localStorage.setItem(OWNER_KEY, userId)
    if (email) localStorage.setItem(OWNER_EMAIL_KEY, email)
}

// A mesma pessoa voltou com outro ID (conta recriada, outro ambiente): os lançamentos daqui passam para o ID atual.
export function adoptDevice(userId, email) {
    localStorage.setItem(OWNER_KEY, userId)
    if (email) localStorage.setItem(OWNER_EMAIL_KEY, email)
    else localStorage.removeItem(OWNER_EMAIL_KEY)
}

// Apaga os lançamentos DESTE aparelho (celular compartilhado, trocar de conta, apagar a conta).
// A cópia na conta, se existir, não é tocada.
export async function wipeLocalData() {
    await clearLocalKey()
    // Também o que veio da parte dividida (spaces.js): a lista, os gastos da casa e o estado de cada espaço.
    ;[...DATA_KEYS, SETTINGS_KEY, 'goals', STATE_KEY, OWNER_KEY, OWNER_EMAIL_KEY, 'dasPaid', 'autoMonthDone', 'lastBackupAt',
        'sharedSpaces', 'sharedHome', 'spaceSync', 'caixaSent'].forEach((key) => localStorage.removeItem(key))
    notifyDataReplaced()
}

// Desliga a cópia SÓ neste aparelho (a cópia na conta continua lá).
export async function disconnectDevice() {
    await clearLocalKey()
    localStorage.removeItem(STATE_KEY)
    localStorage.removeItem(OWNER_KEY)
    localStorage.removeItem(OWNER_EMAIL_KEY)
}

// ---- sincronizar ----
let running = null

export function syncNow(userId) {
    if (!running) running = doSync(userId).finally(() => { running = null })
    return running
}

async function doSync(userId) {
    const owner = dataOwner()
    if (owner && owner !== userId) return { result: 'other-account' }
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) return { result: 'locked' }
    const { dataKey } = local

    const state = readSyncState()
    const data = localData()
    const localHash = await fingerprint(data)
    const remote = await fetchVault(state.version || null)
    const remoteVersion = remote.exists ? remote.version : null
    const action = planSync({ localHash, syncedHash: state.syncedHash ?? null, localVersion: state.version || 0, remoteVersion })

    const finish = async (version, synced) => {
        writeSyncState({ version, syncedHash: await fingerprint(synced), lastSyncAt: new Date().toISOString() })
        return { result: action, version }
    }

    if (action === 'nothing') {
        writeSyncState({ lastSyncAt: new Date().toISOString() })
        return { result: 'nothing' }
    }

    if (action === 'replace') {
        const remoteData = await decryptVault(dataKey, remote)
        writeLocalData(remoteData)
        return finish(remote.version, localData())
    }

    let toSend = data
    let expected = remote.exists ? (action === 'merge' ? remote.version : state.version || 0) : 0
    if (action === 'merge') {
        const remoteData = await decryptVault(dataKey, remote)
        toSend = mergeBackupData(data, remoteData).data
        writeLocalData(toSend)
    }

    let sent = await sendVault(dataKey, toSend, expected)
    if (sent.conflict && sent.current) {
        // Outro aparelho salvou no meio do caminho: junta com o que chegou e tenta uma vez mais.
        const remoteData = await decryptVault(dataKey, sent.current)
        toSend = mergeBackupData(toSend, remoteData).data
        writeLocalData(toSend)
        expected = sent.current.version
        sent = await sendVault(dataKey, toSend, expected)
    }
    if (sent.conflict) throw new Error('Outro aparelho está salvando agora. Tente de novo em instantes.')
    return finish(sent.version, toSend)
}
