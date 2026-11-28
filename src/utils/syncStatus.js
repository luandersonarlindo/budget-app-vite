// Situação da cópia automática, compartilhada entre quem sincroniza (SyncRunner) e a tela (Minha conta).
import { useSyncExternalStore } from 'react'

let current = { state: 'idle', lastSyncAt: null, message: null }
const listeners = new Set()

export function setSyncStatus(patch) {
    current = { ...current, ...patch }
    listeners.forEach((listener) => listener())
}

export function getSyncStatus() {
    return current
}

export function useSyncStatus() {
    return useSyncExternalStore((listener) => {
        listeners.add(listener)
        return () => listeners.delete(listener)
    }, getSyncStatus)
}
