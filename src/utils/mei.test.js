import { describe, expect, it } from 'vitest'
import { meiLimit, meiStatus, revenueByKind } from './mei'

describe('teto do MEI (RF-25)', () => {
    it('R$ 81.000 no ano; proporcional no ano em que abriu', () => {
        expect(meiLimit(2026, '2025-03')).toEqual({ value: 81000, proportional: false, months: 12 })
        expect(meiLimit(2026, '2026-09')).toEqual({ value: 27000, proportional: true, months: 4 })
        expect(meiLimit(2026)).toMatchObject({ value: 81000 })
    })

    it('avisa a partir de 80%, e diferencia passar até 20% e mais de 20%', () => {
        expect(meiStatus(60000, 81000).level).toBe('ok')
        expect(meiStatus(64800, 81000).level).toBe('perto')
        expect(meiStatus(90000, 81000).level).toBe('passou')
        expect(meiStatus(98000, 81000).level).toBe('passou-muito')
        expect(meiStatus(60000, 81000).left).toBe(21000)
    })

    it('separa comércio e serviço para a declaração anual', () => {
        const periods = [{ incomes: [
            { value: 100, date: '2026-02-01', kind: 'comercio' },
            { value: 50, date: '2026-03-01', kind: 'servico' },
            { value: 30, date: '2026-04-01' },
            { value: 999, date: '2025-04-01', kind: 'servico' }
        ] }]
        expect(revenueByKind(periods, 2026, 'ambos')).toEqual({ comercio: 100, servico: 50, semTipo: 30 })
        expect(revenueByKind(periods, 2026, 'servico')).toEqual({ comercio: 0, servico: 180, semTipo: 0 })
    })
})
