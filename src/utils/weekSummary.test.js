import { describe, expect, it } from 'vitest'
import { businessWeekSummary, weekRange, whatsappShareLink } from './weekSummary'

describe('resumo da semana (RF-32)', () => {
    it.each(['2026-11-23', '2026-11-27', '2026-11-29'])('semana de segunda a domingo (%s)', (day) => {
        expect(weekRange(day)).toEqual({ start: '2026-11-23', end: '2026-11-29' })
    })


    it('negócio: vendido, gasto, resultado e fiado', () => {
        const text = businessWeekSummary([{
            incomes: [{ value: 100, date: '2026-11-24' }, { value: 54, date: '2026-11-25', status: 'a_receber' }],
            expenses: [{ value: 40, date: '2026-11-26' }]
        }], '2026-11-27')
        expect(text).toMatch(/Vendi R\$\s154,00 e gastei R\$\s40,00\./)
        expect(text).toMatch(/Sobrou R\$\s114,00\./)
        expect(text).toMatch(/Falta receber R\$\s54,00 de fiado\./)
    })

    it('link do WhatsApp sem número, para a pessoa escolher', () => {
        expect(whatsappShareLink('a b\nc')).toBe('https://wa.me/?text=a%20b%0Ac')
    })
})
