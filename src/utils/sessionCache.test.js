import { describe, expect, it } from 'vitest'
import { cachedSession, forgetSession, gateDecision, rememberSession } from './sessionCache'

describe('login exigido, mas abrindo sem internet', () => {
    it('guarda só o básico da última sessão e esquece depois de 30 dias', () => {
        rememberSession({ id: 'u1', email: 'a@b.c', name: 'Ana', image: 'x' }, 1000)
        expect(cachedSession(1000 + 1)).toEqual({ id: 'u1', email: 'a@b.c', name: 'Ana', at: 1000 })
        expect(cachedSession(1000 + 31 * 24 * 60 * 60 * 1000)).toBeNull()
        forgetSession()
        expect(cachedSession(1001)).toBeNull()
    })

    it('decide entre app, sem internet, entrar ou esperar', () => {
        const cached = { id: 'u1' }
        expect(gateDecision({ user: { id: 'u1' } })).toBe('app')
        expect(gateDecision({ isPending: true })).toBe('wait')
        expect(gateDecision({ isPending: true, cached })).toBe('app')
        expect(gateDecision({ error: new Error('rede'), cached })).toBe('offline')
        expect(gateDecision({ online: false, cached })).toBe('offline')
        expect(gateDecision({ error: new Error('rede') })).toBe('login')
        expect(gateDecision({})).toBe('login')
        expect(gateDecision({ cached })).toBe('login')
    })
})
