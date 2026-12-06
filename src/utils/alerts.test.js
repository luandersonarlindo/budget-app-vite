import { describe, expect, it } from 'vitest'
import { buildAlerts, neutralize } from './alerts'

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

    it('sem negócio não avisa fiado', () => {
        expect(buildAlerts({ budgets }, today).some((a) => /^fiado/.test(a.id))).toBe(false)
    })

    it('com negócio avisa o fiado da semana', () => {
        const businessPeriods = [{ id: 'p', name: 'Nov', incomes: [
            { id: 'i1', value: 50, status: 'a_receber', description: 'Bolo' },
            { id: 'i2', value: 25, status: 'a_receber', description: 'Doce' },
            { id: 'i3', value: 99 }
        ] }]
        const alerts = buildAlerts({ businessPeriods }, today)
        expect(alerts.map((a) => [a.id, a.from, a.until])).toEqual([
            ['fiado-2026-11-23', '2026-11-23', '2026-11-29']
        ])
        expect(alerts[0].title).toMatch(/75,00 a receber/)
        expect(alerts[0].body).toMatch(/^2 vendas fiado/)
    })
})

describe('avisos neutros (RF-53)', () => {
    it('tira o nome e o valor e junta tudo num aviso só', () => {
        const budgets = [{ categories: [{ expenses: [{ id: 'a', description: 'Aluguel', value: 800, date: '2026-11-28', status: 'pendente' }] }] }]
        const alerts = neutralize(buildAlerts({ budgets }, '2026-11-27'))
        expect(alerts).toHaveLength(2)
        alerts.forEach((alert) => {
            expect(alert.title).toBe('Budget App')
            expect(alert.body).toBe('Você tem algo para ver no Budget App.')
            expect(alert.tag).toBe('budget-app')
            expect(JSON.stringify(alert)).not.toMatch(/Aluguel|800/)
        })
    })
})
