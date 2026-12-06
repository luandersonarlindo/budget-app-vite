// Recursos em teste (2026-12-05, docs/analise-essencia.md): o que ficou congelado sai da tela,
// mas o código continua aqui. Um interruptor só, em "Sobre e privacidade", desligado por padrão.
// Congelados: dividir por convite (casa, negócio, caixa, contador e prova em PDF), comissão e gorjeta,
// cartão parcelado e semana a semana.
import { useEffect, useState } from 'react'

export const LABS_KEY = 'labs'
const EVENT = 'labs-changed'

export function labsOn() {
    try {
        return localStorage.getItem(LABS_KEY) === '1'
    } catch {
        return false
    }
}

export function setLabs(on) {
    if (on) localStorage.setItem(LABS_KEY, '1')
    else localStorage.removeItem(LABS_KEY)
    window.dispatchEvent(new Event(EVENT))
}

export function useLabs() {
    const [on, setOn] = useState(labsOn)
    useEffect(() => {
        const update = () => setOn(labsOn())
        window.addEventListener(EVENT, update)
        window.addEventListener('storage', update)
        return () => {
            window.removeEventListener(EVENT, update)
            window.removeEventListener('storage', update)
        }
    }, [])
    return on
}
