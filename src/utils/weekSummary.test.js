import { describe, expect, it } from 'vitest'
import { budgetWeekSummary, businessWeekSummary, weekRange, whatsappShareLink } from './weekSummary'

describe('resumo da semana (RF-32)', () => {
    it.each(['2026-11-23', '2026-11-27', '2026-11-29'])('semana de segunda a domingo (%s)', (day) => {
        expect(weekRange(day)).toEqual({ start: '2026-11-23', end: '2026-11-29' })
    })

    it('casa: gastos da semana por tipo e o que sobra no mês', () => {
        const text = budgetWeekSummary({ value: 1000, categories: [
            { name: 'Essencial', expenses: [{ value: 50, date: '2026-11-24' }, { value: 30, date: '2026-11-10' }, { value: 99, date: '2026-11-25', status: 'nao_pago' }] },
            { name: 'Lazer', expenses: [{ value: 20, date: '2026-11-27' }] }
        ] }, '2026-11-27')
        expect(text).toMatch(/^📒 Minha semana \(23\/11 a 29\/11\)/)
        expect(text).toMatch(/Gastei R\$\s70,00 em 2 anotações\./)
        expect(text).toMatch(/• Essencial: R\$\s50,00\n• Lazer: R\$\s20,00/)
        expect(text).toMatch(/Ainda sobram R\$\s900,00 no mês\./)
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
