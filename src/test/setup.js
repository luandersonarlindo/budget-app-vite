// O Node não tem localStorage/sessionStorage: um armazenamento em memória, zerado a cada teste.
import { beforeEach } from 'vitest'

function memoryStorage() {
    let data = {}
    return {
        getItem: (key) => (key in data ? data[key] : null),
        setItem: (key, value) => { data[key] = String(value) },
        removeItem: (key) => { delete data[key] },
        clear: () => { data = {} },
        key: (index) => Object.keys(data)[index] ?? null,
        get length() { return Object.keys(data).length }
    }
}

globalThis.localStorage = memoryStorage()
globalThis.sessionStorage = memoryStorage()

beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
})
