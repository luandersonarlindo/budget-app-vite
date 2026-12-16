// Espaços divididos: as chaves de cada espaço (guardadas na memória enquanto a página está aberta)
// e a troca de chave quando alguém sai.
import {
    newInboxKeys, newMemberKeys, newSpaceKey, openFromOwner, openKeyBundle, rawKey, sealForMember, sealKey
} from './spaceCrypto'
import { encryptVault, loadLocalKey } from './vaultCrypto'
import { SPACES_KEY, SPACE_SYNC_KEY, readSpaces, setSpaceState, writeJSON } from './spacesLocal'
import { api, appendLog, getDoc } from './spacesApi'
import { readJSON } from './storage'

// ---- chaves ----
export const keyCache = new Map()

export async function myDataKey(userId) {
    const local = await loadLocalKey()
    if (!local || local.userId !== userId) {
        const error = new Error('Para dividir, ligue antes a cópia na conta, em "Minha conta".')
        error.code = 'NO_VAULT'
        throw error
    }
    return local.dataKey
}

export const cacheId = (spaceId, epoch) => `${spaceId}:${epoch || 0}`
const LOST_KEY = 'Você não tem mais a chave deste espaço. Peça um convite novo a quem criou.'

// A chave atual do espaço. Se o dono trocou a chave, a nova chega trancada para esta pessoa
// (pendingKey) e é guardada de novo com a cópia dela. Quem entrou antes da troca de chave
// existir ganha aqui o próprio par de chaves, para receber a próxima.
export async function spaceKeyOf(userId, space) {
    const id = cacheId(space.id, space.keyEpoch)
    if (keyCache.has(id)) return keyCache.get(id)
    if (!space.wrappedKey) throw new Error(LOST_KEY)
    const dataKey = await myDataKey(userId)
    let { key, memberPrivate } = await openKeyBundle(dataKey, space.wrappedKey)
    const saveKey = async (extra = {}) => {
        const wrappedKey = await sealKey(dataKey, key, memberPrivate)
        await api(`/spaces/${space.id}/key`, { method: 'PUT', body: JSON.stringify({ wrappedKey, keyEpoch: space.keyEpoch || 0, ...extra }) })
        // A lista guardada no aparelho passa a ter a chave nova (sem esperar a próxima busca).
        writeJSON(SPACES_KEY, readSpaces().map((item) => (item.id === space.id ? { ...item, wrappedKey, pendingKey: null, hasMemberKey: true } : item)))
    }
    if (space.pendingKey) {
        if (!memberPrivate) throw new Error(LOST_KEY)
        key = await openFromOwner(memberPrivate, space.pendingKey)
        await saveKey()
    } else if (!memberPrivate && space.role !== 'dono') {
        const pair = await newMemberKeys()
        memberPrivate = pair.privateKey
        await saveKey({ publicKey: pair.publicKey })
    }
    keyCache.set(id, key)
    return key
}

// Troca a chave depois que alguém saiu. Os dados voltam trancados com a chave nova; no negócio, as
// chaves antigas ficam guardadas dentro dos dados (para abrir o histórico e vendas que já estavam no
// caminho), e o caixa ganha uma chave pública nova. Quem saiu não recebe nada disso.
export async function rotateKey(userId, space) {
    const oldKey = await spaceKeyOf(userId, space)
    const dataKey = await myDataKey(userId)
    const { version, doc } = await getDoc(oldKey, space.id)
    const newKey = await newSpaceKey()
    const { members } = await api(`/spaces/${space.id}/member-keys`)
    const memberKeys = await Promise.all(members.filter((member) => member.publicKey)
        .map(async (member) => ({ userId: member.userId, sealed: await sealForMember(member.publicKey, newKey) })))
    const next = { ...(doc || (space.kind === 'casa' ? { entries: [] } : {})) }
    let publicKey
    if (space.kind === 'negocio') {
        const inbox = await newInboxKeys()
        next.oldKeys = [...(doc?.oldKeys || []), await rawKey(oldKey)].slice(-20)
        next.oldInboxKeys = [...(doc?.oldInboxKeys || []), ...(doc?.inboxKey ? [doc.inboxKey] : [])].slice(-20)
        next.inboxKey = inbox.privateKey
        publicKey = inbox.publicKey
    }
    const sent = await api(`/spaces/${space.id}/rekey`, {
        method: 'POST',
        body: JSON.stringify({
            version, keyEpoch: space.keyEpoch || 0, ...(await encryptVault(newKey, next)),
            wrappedKey: await sealKey(dataKey, newKey), ...(publicKey ? { publicKey } : {}), memberKeys
        })
    })
    keyCache.set(cacheId(space.id, sent.keyEpoch), newKey)
    const state = readJSON(SPACE_SYNC_KEY, {})[space.id]
    if (state && state.version === version) setSpaceState(space.id, { version: sent.version })
    if (space.kind === 'negocio') await appendLog(newKey, space.id, [{ text: 'trocou a chave do negócio porque alguém saiu' }])
    return sent
}
