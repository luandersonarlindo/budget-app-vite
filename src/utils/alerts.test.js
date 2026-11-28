import { describe, expect, it } from 'vitest'
import { buildAlerts } from './alerts'

const today = '2026-11-27'

describe('avisos no celular (RF-30)', () => {
    const budgets = [{ categories: [{ expenses: [
        { id: 'a', description: 'Luz', value: 120, date: '2026-11-28', status: 'pendente' },
        { id: 'b', description: 'Água', value: 80, date: '2026-11-25' },
        { id: 'c', description: 'Mercado', value: 300, date: '2026-11-28', status: 'pago' },
        { id: 'd', description: 'Antiga', value: 10, date: '2026-10-01', status: 'pendente' },
        { id: 'e', description: 'Sem data', value: 10, status: 'pendente' }
    ] }] }]

    it('avisa conta pendente na véspera e no dia, e atrasada por 3 dias', () => {
        const alerts = buildAlerts({ budgets }, today)
        expect(alerts.map((a) => [a.id, a.from, a.until])).toEqual([
            ['conta-a-2026-11-28', '2026-11-27', '2026-11-28'],
            ['atrasada-a-2026-11-28', '2026-11-29', '2026-12-01'],
            ['conta-b-2026-11-25', '2026-11-24', '2026-11-25'],
            ['atrasada-b-2026-11-25', '2026-11-26', '2026-11-28']
        ])
        expect(alerts[0].title).toBe('Conta vencendo: Luz')
        expect(alerts[0].body).toMatch(/R\$\s120,00, vence em 28\/11\/2026/)
    })

    it('sem negócio não avisa DAS nem fiado', () => {
        expect(buildAlerts({ budgets }, today).some((a) => /^(das|fiado)/.test(a.id))).toBe(false)
    })

    it('com negócio avisa DAS deste mês e do próximo, DAS atrasado e o fiado da semana', () => {
        const businessPeriods = [{ id: 'p', name: 'Nov', incomes: [
            { id: 'i1', value: 50, status: 'a_receber', description: 'Bolo' },
            { id: 'i2', value: 25, status: 'a_receber', description: 'Doce' },
            { id: 'i3', value: 99 }
        ] }]
        const alerts = buildAlerts({ businessPeriods }, today)
        expect(alerts.map((a) => [a.id, a.from, a.until])).toEqual([
            ['das-2026-11', '2026-11-18', '2026-11-20'],
            ['das-2026-12', '2026-12-18', '2026-12-20'],
            ['das-atrasado-2026-11', '2026-11-21', '2026-11-25'],
            ['fiado-2026-11-23', '2026-11-23', '2026-11-29']
        ])
        expect(alerts[3].title).toMatch(/75,00 a receber/)
        expect(alerts[3].body).toMatch(/^2 vendas fiado/)
    })

    it('DAS pago não gera aviso daquele mês', () => {
        const ids = buildAlerts({ businessPeriods: [{ incomes: [] }], dasPaid: ['2026-11'] }, today).map((a) => a.id)
        expect(ids).toEqual(['das-2026-12'])
    })

    it('vira o ano', () => {
        expect(buildAlerts({ businessPeriods: [{ incomes: [] }] }, '2026-12-27')[1].id).toBe('das-2027-01')
    })
})
