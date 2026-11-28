// Cofre criptografado (etapa 5 de docs/plano-deploy.md). Tudo acontece no aparelho:
// - a CHAVE DOS DADOS (AES-GCM 256) tranca a cópia antes de subir; o servidor nunca a vê aberta;
// - a chave fica guardada no servidor só EMBRULHADA por um código (recuperação ou outro aparelho),
//   com uma chave tirada do código por PBKDF2-SHA-256.
// Sem o aparelho e sem o código, ninguém abre a cópia, nem quem administra o servidor.

const ITERATIONS = 310000
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ' // base32 de Crockford: sem I, L, O e U

function toBase64(bytes) {
    let binary = ''
    new Uint8Array(bytes).forEach((byte) => { binary += String.fromCharCode(byte) })
    return btoa(binary)
}

function fromBase64(text) {
    return Uint8Array.from(atob(text), (char) => char.charCodeAt(0))
}

function randomCode(bytes) {
    const random = crypto.getRandomValues(new Uint8Array(bytes))
    let bits = 0
    let value = 0
    let out = ''
    random.forEach((byte) => {
        value = (value << 8) | byte
        bits += 8
        while (bits >= 5) {
            out += ALPHABET[(value >>> (bits - 5)) & 31]
            bits -= 5
        }
    })
    if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31]
    return out
}

function group(code) {
    return code.match(/.{1,4}/g).join('-')
}

// Código de recuperação: 20 bytes aleatórios = 32 caracteres, em 8 grupos de 4.
export function newRecoveryCode() {
    return group(randomCode(20))
}

// Código temporário para ligar outro aparelho: 60 bits, em 3 grupos de 4, vale poucos minutos.
export function newDeviceCode() {
    return group(randomCode(8).slice(0, 12))
}

// O que a pessoa digita vira o código canônico: maiúsculas, sem espaços/traços, O→0, I e L→1.
export function normalizeCode(input) {
    return String(input || '')
        .toUpperCase()
        .replace(/[\s-]+/g, '')
        .replace(/O/g, '0')
        .replace(/[IL]/g, '1')
}

export async function generateDataKey() {
    return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt'])
}

async function keyFromCode(code, salt) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizeCode(code)), 'PBKDF2', false, ['deriveKey'])
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
        material,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    )
}

// Embrulha a chave dos dados com um código. Devolve o que vai para o servidor (tabela key_wrap).
export async function wrapDataKey(dataKey, code) {
    const salt = crypto.getRandomValues(new Uint8Array(16))
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const raw = await crypto.subtle.exportKey('raw', dataKey)
    const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFromCode(code, salt), raw)
    const packed = new Uint8Array(iv.length + sealed.byteLength)
    packed.set(iv)
    packed.set(new Uint8Array(sealed), iv.length)
    return { salt: toBase64(salt), wrappedKey: toBase64(packed) }
}

// Desembrulha com o código; lança "Código errado" se não conferir (o AES-GCM detecta).
export async function unwrapDataKey({ salt, wrappedKey }, code) {
    const packed = fromBase64(wrappedKey)
    const key = await keyFromCode(code, fromBase64(salt))
    let raw
    try {
        raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: packed.slice(0, 12) }, key, packed.slice(12))
    } catch {
        throw new Error('Código errado. Confira cada grupo de letras e números.')
    }
    return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, true, ['encrypt', 'decrypt'])
}

export async function encryptVault(dataKey, data) {
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, dataKey, new TextEncoder().encode(JSON.stringify(data)))
    return { iv: toBase64(iv), ciphertext: toBase64(sealed) }
}

export async function decryptVault(dataKey, { iv, ciphertext }) {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(iv) }, dataKey, fromBase64(ciphertext))
    return JSON.parse(new TextDecoder().decode(plain))
}

// Impressão digital dos dados (para saber se algo mudou desde a última cópia).
export async function fingerprint(data) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(data)))
    return toBase64(digest)
}

// ---- Guarda da chave no aparelho (IndexedDB). A CryptoKey é guardada como objeto. ----
const DB_NAME = 'budget-app-keys'

function openDb() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1)
        request.onupgradeneeded = () => request.result.createObjectStore('keys')
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
    })
}

export async function saveLocalKey(userId, dataKey) {
    const db = await openDb()
    await new Promise((resolve, reject) => {
        const tx = db.transaction('keys', 'readwrite')
        tx.objectStore('keys').put({ userId, dataKey }, 'data')
        tx.oncomplete = resolve
        tx.onerror = () => reject(tx.error)
    })
    db.close()
}

export async function loadLocalKey() {
    const db = await openDb()
    const value = await new Promise((resolve, reject) => {
        const request = db.transaction('keys').objectStore('keys').get('data')
        request.onsuccess = () => resolve(request.result || null)
        request.onerror = () => reject(request.error)
    })
    db.close()
    return value
}

export async function clearLocalKey() {
    const db = await openDb()
    await new Promise((resolve) => {
        const tx = db.transaction('keys', 'readwrite')
        tx.objectStore('keys').delete('data')
        tx.oncomplete = resolve
        tx.onerror = resolve
    })
    db.close()
}
