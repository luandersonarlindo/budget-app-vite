// Espaços divididos: as chamadas à API (/api/spaces e /api/invites) e a leitura e gravação dos dados trancados.
import { decryptVault, encryptVault } from './vaultCrypto'
import { SPACES_KEY, writeJSON } from './spacesLocal'

export async function api(path, init = {}) {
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

export async function fetchSpaces() {
    const { spaces } = await api('/spaces')
    writeJSON(SPACES_KEY, spaces)
    return spaces
}

export async function readInvite(inviteId) {
    return api(`/invites/${inviteId}`)
}

export async function listMembers(spaceId) {
    return (await api(`/spaces/${spaceId}/members`)).members
}

// ---- histórico (RF-46) ----
export async function appendLog(spaceKey, spaceId, items) {
    if (items.length === 0) return
    for (let start = 0; start < items.length; start += 50) {
        const entries = await Promise.all(items.slice(start, start + 50).map((item) => encryptVault(spaceKey, item)))
        await api(`/spaces/${spaceId}/log`, { method: 'POST', body: JSON.stringify({ entries }) })
    }
}

export async function getDoc(spaceKey, spaceId) {
    const remote = await api(`/spaces/${spaceId}/data`)
    return { version: remote?.version || 0, doc: remote?.ciphertext ? await decryptVault(spaceKey, remote) : null }
}

export async function putDoc(spaceKey, space, version, doc) {
    try {
        const sent = await api(`/spaces/${space.id}/data`, { method: 'PUT', body: JSON.stringify({ version, keyEpoch: space.keyEpoch || 0, ...(await encryptVault(spaceKey, doc)) }) })
        return { ok: true, version: sent.version }
    } catch (error) {
        if (error.status === 409) return { ok: false }
        throw error
    }
}
