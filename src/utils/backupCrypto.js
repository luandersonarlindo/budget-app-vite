// Cópia com senha (RF-35): AES-GCM 256 com chave tirada da senha por PBKDF2-SHA-256.
// Sem a senha o arquivo não abre, nem por nós: não há como recuperar uma senha esquecida.
// crypto.subtle só existe em página segura (HTTPS ou localhost).

const ITERATIONS = 310000
const encoder = new TextEncoder()
const decoder = new TextDecoder()

export function canEncrypt() {
    return Boolean(globalThis.crypto?.subtle && globalThis.crypto?.getRandomValues)
}

function toBase64(bytes) {
    let binary = ''
    bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
    return btoa(binary)
}

function fromBase64(text) {
    return Uint8Array.from(atob(text), (char) => char.charCodeAt(0))
}

async function deriveKey(password, salt, iterations) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey'])
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
        material,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    )
}

export async function encryptText(text, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16))
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const key = await deriveKey(password, salt, ITERATIONS)
    const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(text)))
    return JSON.stringify({
        app: 'budget-app',
        encrypted: true,
        version: 1,
        kdf: 'PBKDF2-SHA-256',
        iterations: ITERATIONS,
        salt: toBase64(salt),
        iv: toBase64(iv),
        data: toBase64(data)
    })
}

export function isEncryptedBackup(text) {
    try {
        const value = JSON.parse(text)
        return value?.app === 'budget-app' && value.encrypted === true
    } catch {
        return false
    }
}

// Lança Error('Senha errada…') se a senha não confere (o AES-GCM detecta).
export async function decryptText(text, password) {
    const box = JSON.parse(text)
    const key = await deriveKey(password, fromBase64(box.salt), Number(box.iterations) || ITERATIONS)
    try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(box.iv) }, key, fromBase64(box.data))
        return decoder.decode(plain)
    } catch {
        throw new Error('Senha errada. Confira maiúsculas e minúsculas e tente de novo; seus dados de agora não foram mexidos.')
    }
}
