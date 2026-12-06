// Criptografia do uso compartilhado (passo 8). Tudo acontece no aparelho, como na cópia (vaultCrypto.js):
// - cada espaço (casa ou negócio dividido) tem uma CHAVE DO ESPAÇO (AES-GCM 256), criada por quem divide;
// - ela fica no servidor trancada pela chave da cópia de cada pessoa (sealKey) e, no convite,
//   por um código que só existe no link do WhatsApp (wrapDataKey);
// - o caixa não recebe a chave: manda cada venda trancada com a chave pública do negócio (ECDH P-256),
//   e só quem tem a chave privada (guardada dentro dos dados do negócio) abre.
import { decryptVault, encryptVault, generateDataKey } from './vaultCrypto'

const toBase64 = (bytes) => {
    let binary = ''
    new Uint8Array(bytes).forEach((byte) => { binary += String.fromCharCode(byte) })
    return btoa(binary)
}
const fromBase64 = (text) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0))
const ECDH = { name: 'ECDH', namedCurve: 'P-256' }

export const newSpaceKey = generateDataKey

// Chave do espaço trancada pela chave da cópia da pessoa (texto base64 para o servidor).
export async function sealKey(dataKey, spaceKey) {
    const raw = await crypto.subtle.exportKey('raw', spaceKey)
    return btoa(JSON.stringify(await encryptVault(dataKey, { k: toBase64(raw) })))
}

export async function openKey(dataKey, sealed) {
    const { k } = await decryptVault(dataKey, JSON.parse(atob(sealed)))
    return crypto.subtle.importKey('raw', fromBase64(k), { name: 'AES-GCM' }, true, ['encrypt', 'decrypt'])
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
