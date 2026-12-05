import { describe, expect, it } from 'vitest'
import { dailyAllowance, nextPayDate, normalizeSources, sourcesTotal } from './household'

describe('o que entrou (RF-10)', () => {
    it('soma as fontes e ignora linhas vazias', () => {
        expect(sourcesTotal([{ label: 'Salário', value: 1412 }, { label: 'Bico', value: '300.5' }, { label: '', value: 50 }, { label: 'Nada', value: 0 }])).toBe(1712.5)
        expect(normalizeSources([{ label: '  Bolsa Família ', value: 600 }])).toEqual([{ id: undefined, label: 'Bolsa Família', value: 600 }])
    })
})

describe('quanto dá para gastar por dia (RF-16)', () => {
    it('o próximo pagamento: este mês, o seguinte, a virada do ano e o dia 31', () => {
        expect(nextPayDate('2026-12-05', 10)).toBe('2026-12-10')
        expect(nextPayDate('2026-12-10', 10)).toBe('2027-01-10')
        expect(nextPayDate('2026-12-05', null)).toBe('2027-01-01')
        expect(nextPayDate('2027-02-05', 31)).toBe('2027-02-28')
    })

    it('divide o que sobra pelos dias até o pagamento, contando hoje', () => {
        expect(dailyAllowance({ available: 500, todayISO: '2026-12-05', payDay: 10 })).toEqual({ perDay: 100, days: 5, until: '2026-12-10', over: false })
        expect(dailyAllowance({ available: 1602, todayISO: '2026-12-05', payDay: 10 }).perDay).toBe(320.4)
        expect(dailyAllowance({ available: 100, todayISO: '2026-12-31', payDay: null }).days).toBe(1)
        expect(dailyAllowance({ available: -20, todayISO: '2026-12-05', payDay: 10 })).toMatchObject({ perDay: 0, over: true })
    })
})
