// IDs dos lançamentos. crypto.randomUUID() só existe em página segura (HTTPS ou localhost)
// e no Safari a partir do iOS 15.4: aberto pelo IP da rede (http://192.168...), criar orçamento falhava.
// crypto.getRandomValues() funciona em qualquer página; Math.random() fica como último recurso.
export function newId() {
    const c = globalThis.crypto
    if (typeof c?.randomUUID === 'function') {
        try {
            return c.randomUUID()
        } catch {
            // segue para o plano B
        }
    }
    const bytes = new Uint8Array(16)
    if (typeof c?.getRandomValues === 'function') c.getRandomValues(bytes)
    else for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256)
    bytes[6] = (bytes[6] & 0x0f) | 0x40 // versão 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80 // variante RFC 4122
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}
