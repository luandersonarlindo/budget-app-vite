import { describe, expect, it } from 'vitest'
import { answerOffer, nextOffer, noteData, readOffers, snoozeUnlock } from './offers'
import { shouldRemindBackup } from './backup'

const base = { pinSupported: true, pinOn: false, hasData: false, vault: 'needs-setup' }

describe('oferecer o que protege (RF-54)', () => {
    it('começa pelo PIN, mas só depois do primeiro lançamento', () => {
        expect(nextOffer(readOffers(), { ...base, today: '2026-12-04' })).toBeNull()
        expect(nextOffer(readOffers(), { ...base, hasData: true, today: '2026-12-04' })).toBe('pin')
    })

    it('uma oferta nova por dia, na ordem PIN → cópia → lembrete', () => {
        let state = readOffers()
        state = noteData(state, true, '2026-12-04')
        state = answerOffer(state, 'pin', 'later', '2026-12-04')
        const env = { ...base, hasData: true }
        expect(nextOffer(state, { ...env, today: '2026-12-04' })).toBeNull()
        expect(nextOffer(state, { ...env, today: '2026-12-05' })).toBe('vault')
        state = answerOffer(state, 'vault', 'yes', '2026-12-05')
        expect(nextOffer(state, { ...env, vault: 'active', today: '2026-12-06' })).toBe('reminder')
        state = answerOffer(state, 'reminder', 'later', '2026-12-06')
        expect(nextOffer(state, { ...env, vault: 'active', today: '2026-12-30' })).toBeNull()
        expect(nextOffer(state, { ...env, vault: 'active', today: '2027-01-05' })).toBe('pin')
    })

    it('não oferece o que já está ligado, e espera o primeiro lançamento', () => {
        const state = readOffers()
        expect(nextOffer(state, { ...base, pinOn: true, today: '2026-12-04' })).toBeNull()
        expect(nextOffer(state, { ...base, pinSupported: false, hasData: true, today: '2026-12-04' })).toBe('vault')
        expect(nextOffer(state, { ...base, pinOn: true, hasData: true, vault: 'active', today: '2026-12-04' })).toBeNull()
    })

    it('o lembrete espera o dia seguinte ao primeiro lançamento', () => {
        const state = noteData(readOffers(), true, '2026-12-04')
        const env = { ...base, pinOn: true, hasData: true, vault: 'active' }
        expect(nextOffer(state, { ...env, today: '2026-12-04' })).toBeNull()
        expect(nextOffer(state, { ...env, today: '2026-12-05' })).toBe('reminder')
        expect(noteData(state, true, '2026-12-09').firstDataDay).toBe('2026-12-04')
    })

    it('a escolha fica guardada no aparelho', () => {
        answerOffer(readOffers(), 'pin', 'later', '2026-12-04')
        expect(readOffers().answers.pin).toBe('later')
    })
})

describe('"Agora não" volta depois de 30 dias (D9)', () => {
    const env = { ...base, pinOn: true, hasData: true, vault: 'needs-setup' }

    it('oferece de novo no 30º dia, e de novo 30 dias depois de outro "Agora não"', () => {
        let state = answerOffer(readOffers(), 'vault', 'later', '2026-12-05')
        expect(nextOffer(state, { ...env, today: '2027-01-03' })).toBeNull()
        expect(nextOffer(state, { ...env, today: '2027-01-04' })).toBe('vault')
        state = answerOffer(state, 'vault', 'later', '2027-01-04')
        expect(nextOffer(state, { ...env, today: '2027-02-02' })).toBeNull()
        expect(nextOffer(state, { ...env, today: '2027-02-03' })).toBe('vault')
    })

    it('"sim" não volta, e cada oferta conta os próprios 30 dias', () => {
        let state = answerOffer(readOffers(), 'vault', 'yes', '2026-12-05')
        expect(nextOffer(state, { ...env, today: '2027-06-01' })).toBeNull()
        state = noteData(answerOffer(readOffers(), 'pin', 'later', '2026-12-01'), true, '2026-12-01')
        state = answerOffer(state, 'vault', 'later', '2026-12-20')
        const both = { ...base, hasData: true }
        expect(nextOffer(state, { ...both, today: '2026-12-31' })).toBe('pin')
    })

    it('quem disse "Agora não" antes da D9 usa o dia da última resposta', () => {
        localStorage.setItem('protectionOffers', JSON.stringify({ answers: { vault: 'later' }, answeredDay: '2026-12-04' }))
        expect(nextOffer(readOffers(), { ...env, today: '2027-01-02' })).toBeNull()
        expect(nextOffer(readOffers(), { ...env, today: '2027-01-03' })).toBe('vault')
    })
})

describe('celular novo com cópia na conta (RF-55)', () => {
    it('vem antes de tudo e "Agora não" esconde só até amanhã', () => {
        let state = answerOffer(readOffers(), 'pin', 'yes', '2026-12-04')
        const env = { ...base, vault: 'needs-unlock' }
        expect(nextOffer(state, { ...env, today: '2026-12-04' })).toBe('unlock')
        state = snoozeUnlock(state, '2026-12-04')
        expect(nextOffer(state, { ...env, today: '2026-12-04' })).toBeNull()
        expect(nextOffer(state, { ...env, today: '2026-12-05' })).toBe('unlock')
    })
})

describe('lembrete de salvar cópia em arquivo', () => {
    it('não aparece com a cópia automática ligada neste aparelho', () => {
        localStorage.setItem('budgets', JSON.stringify([{ id: 'b' }]))
        expect(shouldRemindBackup()).toBe(true)
        localStorage.setItem('syncState', JSON.stringify({ version: 3, lastSyncAt: '2026-12-04T10:00:00Z' }))
        expect(shouldRemindBackup()).toBe(false)
    })
})
