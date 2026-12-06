// Criptografia do uso compartilhado (passo 8). Tudo acontece no aparelho, como na cópia (vaultCrypto.js):
// - cada espaço (casa ou negócio dividido) tem uma CHAVE DO ESPAÇO (AES-GCM 256), criada por quem divide;
// - ela fica no servidor trancada pela chave da cópia de cada pessoa (sealKey) e, no convite,
//   por um código que quem convida diz por telefone ou pessoalmente, fora do link (wrapDataKey);
// - o caixa não recebe a chave: manda cada venda trancada com a chave pública do negócio (ECDH P-256),
//   e só quem tem a chave privada (guardada dentro dos dados do negócio) abre;
// - cada participante tem também um par de chaves próprio (ECDH P-256). A privada fica junto da chave do
//   espaço, trancada pela cópia da pessoa; a pública vai para o servidor. Quando alguém sai, o dono cria
//   uma chave nova e a tranca com a pública de cada um que ficou (decisão D7, opção C).
import { decryptVault, encryptVault, generateDataKey } from './vaultCrypto'

const toBase64 = (bytes) => {
    let binary = ''
    new Uint8Array(bytes).forEach((byte) => { binary += String.fromCharCode(byte) })
    return btoa(binary)
}
const fromBase64 = (text) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0))
const ECDH = { name: 'ECDH', namedCurve: 'P-256' }

export const newSpaceKey = generateDataKey

export const rawKey = async (key) => toBase64(await crypto.subtle.exportKey('raw', key))
export const importRawKey = (text) => crypto.subtle.importKey('raw', fromBase64(text), { name: 'AES-GCM' }, true, ['encrypt', 'decrypt'])

// Chave do espaço trancada pela chave da cópia da pessoa (texto base64 para o servidor).
// memberPrivate (JWK) é a chave privada da pessoa neste espaço, quando ela tem uma.
export async function sealKey(dataKey, spaceKey, memberPrivate = null) {
    const data = { k: await rawKey(spaceKey), ...(memberPrivate ? { p: memberPrivate } : {}) }
    return btoa(JSON.stringify(await encryptVault(dataKey, data)))
}

// Devolve { key, memberPrivate } (memberPrivate é null em quem entrou antes da troca de chave existir).
export async function openKeyBundle(dataKey, sealed) {
    const { k, p } = await decryptVault(dataKey, JSON.parse(atob(sealed)))
    return { key: await importRawKey(k), memberPrivate: p || null }
}

export async function openKey(dataKey, sealed) {
    return (await openKeyBundle(dataKey, sealed)).key
}

// Par de chaves do participante: mesma curva do caixa.
export const newMemberKeys = () => newInboxKeys()

// O dono tranca a chave nova para um participante; só a privada dele abre.
export async function sealForMember(memberPublic, spaceKey) {
    return sealForInbox(memberPublic, { k: await rawKey(spaceKey) })
}

export async function openFromOwner(memberPrivate, sealed) {
    return importRawKey((await openInbox(memberPrivate, sealed)).k)
}

// Abre com a chave atual ou, se não der, com as antigas (histórico gravado antes de uma troca).
export async function decryptAny(keys, payload) {
    let last
    for (const key of keys) {
        try {
            return await decryptVault(key, payload)
        } catch (error) {
            last = error
        }
    }
    throw last || new Error('sem chave')
}

// Par de chaves do caixa: a pública vai para o servidor; a privada, para dentro dos dados trancados do negócio.
export async function newInboxKeys() {
    const pair = await crypto.subtle.generateKey(ECDH, true, ['deriveKey'])
    return {
        publicKey: toBase64(await crypto.subtle.exportKey('raw', pair.publicKey)),
        privateKey: await crypto.subtle.exportKey('jwk', pair.privateKey)
    }
}

async function sharedKey(privateKey, publicKey) {
    return crypto.subtle.deriveKey({ name: 'ECDH', public: publicKey }, privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}

// Tranca uma venda para o dono: uma chave nova a cada venda, que o próprio caixa não guarda.
export async function sealForInbox(publicKeyText, data) {
    const ownerPublic = await crypto.subtle.importKey('raw', fromBase64(publicKeyText), ECDH, false, [])
    const once = await crypto.subtle.generateKey(ECDH, true, ['deriveKey'])
    const key = await sharedKey(once.privateKey, ownerPublic)
    const sealed = await encryptVault(key, data)
    return btoa(JSON.stringify({ e: toBase64(await crypto.subtle.exportKey('raw', once.publicKey)), ...sealed }))
}

export async function openInbox(privateKeyJwk, payload) {
    const { e, iv, ciphertext } = JSON.parse(atob(payload))
    const privateKey = await crypto.subtle.importKey('jwk', privateKeyJwk, ECDH, false, ['deriveKey'])
    const senderPublic = await crypto.subtle.importKey('raw', fromBase64(e), ECDH, false, [])
    return decryptVault(await sharedKey(privateKey, senderPublic), { iv, ciphertext })
}
