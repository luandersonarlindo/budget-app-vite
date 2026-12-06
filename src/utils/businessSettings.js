// Ajustes do Negócio (passo 6): DAS mês a mês (RF-64), tipo do MEI e teto (RF-25), taxa da maquininha (RF-60).
// Ficam numa chave própria do aparelho, que entra na cópia automática e na cópia de segurança
// (backup.js e sync.js). Formato:
// { dasStart: 'AAAA-MM', dasPaid: { 'AAAA-MM': 'AAAA-MM-DD' }, activity: 'comercio' | 'servico' | 'ambos', cardFee: 3.5 }
import { useEffect, useState } from 'react'
import { notifyDataReplaced, onDataReplaced } from './dataEvents'

export const SETTINGS_KEY = 'businessSettings'

export function normalizeSettings(value) {
    const settings = value && typeof value === 'object' && !Array.isArray(value) ? value : {}
    const dasPaid = settings.dasPaid && typeof settings.dasPaid === 'object' && !Array.isArray(settings.dasPaid) ? settings.dasPaid : {}
    return { ...settings, dasPaid }
}

export function readSettings() {
    try {
        return normalizeSettings(JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null'))
    } catch {
        return normalizeSettings(null)
    }
}

export function writeSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalizeSettings(settings)))
}

// Junta os ajustes de dois aparelhos: o daqui vence nos valores; os DAS pagos se somam.
export function mergeSettings(current, incoming) {
    const a = normalizeSettings(current)
    const b = normalizeSettings(incoming)
    return { ...b, ...a, dasPaid: { ...b.dasPaid, ...a.dasPaid } }
}

// Gancho: lê, grava e acompanha a troca de dados pela sincronização.
export function useBusinessSettings() {
    const [settings, setSettings] = useState(readSettings)
    useEffect(() => onDataReplaced(() => setSettings(readSettings())), [])
    const update = (patch) => {
        setSettings((prev) => {
            const next = normalizeSettings(typeof patch === 'function' ? patch(prev) : { ...prev, ...patch })
            writeSettings(next)
            return next
        })
    }
    return [settings, update]
}

export { notifyDataReplaced }

// DAS, teto e relatório do ano só para quem é MEI (docs/analise-essencia.md).
// true / false: a pessoa respondeu; null: ainda não perguntado. Quem já usava o DAS conta como MEI.
export function meiAnswer(settings = {}) {
    if (settings.mei === true || settings.mei === false) return settings.mei
    const usedDas = Object.keys(settings.dasPaid || {}).length > 0 || Boolean(settings.dasStart) || Boolean(settings.meiOpened) || Boolean(settings.activity)
    return usedDas ? true : null
}
