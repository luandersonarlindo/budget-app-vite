import { describe, expect, it } from 'vitest'
import { goalForecast, mergeGoals, savedOf } from './goals'

const goal = { id: 'g', name: 'Moto', target: 12000, deposits: [{ id: 'a', date: '2026-10-05', value: 1000 }, { id: 'b', date: '2026-11-05', value: 1000 }, { id: 'c', date: '2026-12-02', value: 1000 }] }

describe('metas (RF-17)', () => {
    it('quanto falta e em que mês chego, pelo ritmo de verdade', () => {
        expect(savedOf(goal)).toBe(3000)
        expect(goalForecast(goal, '2026-12-05')).toMatchObject({ left: 9000, pace: 1000, months: 9, month: '2027-09', label: 'setembro 2027', source: 'ritmo', pct: 25 })
    })

    it('com o plano mensal da pessoa, usa o plano', () => {
        expect(goalForecast({ ...goal, monthly: 1500 }, '2026-12-05')).toMatchObject({ pace: 1500, months: 6, month: '2027-06', source: 'plano' })
    })

    it('antes de guardar no mês, este mês conta: guardar não muda o mês previsto', () => {
        const fresh = { target: 12000, monthly: 1500, deposits: [] }
        expect(goalForecast(fresh, '2026-12-05').month).toBe('2027-07')
        expect(goalForecast({ ...fresh, deposits: [{ id: 'x', date: '2026-12-05', value: 1500 }] }, '2026-12-05').month).toBe('2027-07')
    })

    it('sem depósito nem plano, não inventa mês; meta batida', () => {
        expect(goalForecast({ target: 500, deposits: [] }, '2026-12-05')).toMatchObject({ left: 500, month: null })
        expect(goalForecast({ target: 500, deposits: [{ value: 600, date: '2026-12-01' }] }, '2026-12-05')).toMatchObject({ done: true, left: 0, pct: 100 })
    })

    it('juntar dois aparelhos soma os depósitos sem repetir', () => {
        const other = { ...goal, deposits: [...goal.deposits.slice(0, 1), { id: 'z', date: '2026-12-04', value: 200 }] }
        const merged = mergeGoals([goal], [other, { id: 'h', name: 'Geladeira', target: 3000, deposits: [] }])
        expect(merged).toHaveLength(2)
        expect(savedOf(merged[0])).toBe(3200)
    })
})
