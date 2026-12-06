import { describe, expect, it } from 'vitest'
import { expenseState } from './expenseState'

describe('expenseState', () => {
    const today = '2026-12-05'
    it('dá a palavra pelo status e pela data', () => {
        expect(expenseState({ status: 'pago', date: '2026-12-01' }, today)).toBe('paga')
        expect(expenseState({ status: 'nao_pago' }, today)).toBe('cancelada')
        expect(expenseState({ status: 'pendente', date: '2026-12-04' }, today)).toBe('vencida')
        expect(expenseState({ status: 'pendente', date: '2026-12-05' }, today)).toBe('falta')
        expect(expenseState({}, today)).toBe('falta')
    })
})
