import { describe, expect, it } from 'vitest'
import { cashBreakdown } from './cash'

describe('cashBreakdown', () => {
    it('separa em notas e deixa o resto em moedas', () => {
        expect(cashBreakdown(413)).toEqual({ notes: [{ value: 200, count: 2 }, { value: 10, count: 1 }, { value: 2, count: 1 }], coins: 1 })
        expect(cashBreakdown(87.35)).toEqual({ notes: [{ value: 50, count: 1 }, { value: 20, count: 1 }, { value: 10, count: 1 }, { value: 5, count: 1 }, { value: 2, count: 1 }], coins: 0.35 })
    })
    it('só moedas quando a sobra é menor que R$ 2', () => {
        expect(cashBreakdown(1.5)).toEqual({ notes: [], coins: 1.5 })
    })
    it('não mostra nada para zero, negativo ou valor inválido', () => {
        expect(cashBreakdown(0)).toBeNull()
        expect(cashBreakdown(-20)).toBeNull()
        expect(cashBreakdown('abc')).toBeNull()
    })
    it('desiste quando seriam notas demais', () => {
        expect(cashBreakdown(6100)).toBeNull()
        expect(cashBreakdown(6000)).toEqual({ notes: [{ value: 200, count: 30 }], coins: 0 })
    })
    it('não erra centavos por arredondamento', () => {
        expect(cashBreakdown(0.3).coins).toBe(0.3)
        expect(cashBreakdown(2.07)).toEqual({ notes: [{ value: 2, count: 1 }], coins: 0.07 })
    })
})
