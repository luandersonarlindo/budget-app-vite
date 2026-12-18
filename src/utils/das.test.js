import { describe, expect, it } from 'vitest'
import { dasAlerts, dasGroups, dasRows, dasSummary, dueDate, filterRows, markPaidAll, startOptions } from './das'

const addDays = (iso, n) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10) }
const fmt = (iso) => iso.split('-').reverse().join('/')

describe('DAS do MEI mês a mês (RF-64)', () => {
    const settings = { dasStart: '2026-09', dasPaid: { '2026-09': '2026-10-15' } }

    it('vence no dia 20 do mês seguinte, inclusive na virada do ano', () => {
        expect(dueDate('2026-11')).toBe('2026-12-20')
        expect(dueDate('2026-12')).toBe('2027-01-20')
    })

    it('uma linha por mês, do início até hoje: pago, atrasado e a vencer', () => {
        const rows = dasRows(settings, '2026-12-05')
        expect(rows.map((r) => [r.month, r.state])).toEqual([
            ['2026-12', 'a-vencer'], ['2026-11', 'a-vencer'], ['2026-10', 'atrasado'], ['2026-09', 'pago']
        ])
        expect(rows[3].paidOn).toBe('2026-10-15')
    })

    it('no dia 20 ainda está em dia; no 21 passa a atrasado', () => {
        expect(dasRows(settings, '2026-12-20').find((r) => r.month === '2026-11').state).toBe('a-vencer')
        expect(dasRows(settings, '2026-12-21').find((r) => r.month === '2026-11').state).toBe('atrasado')
    })

    it('resumo e filtro', () => {
        const rows = dasRows(settings, '2026-12-05')
        expect(dasSummary(rows)).toMatchObject({ late: 1, oldestLate: { month: '2026-10' }, next: { month: '2026-11' } })
        expect(dasSummary(dasRows({ ...settings, dasPaid: { ...settings.dasPaid, '2026-10': '2026-12-01' } }, '2026-12-05')).late).toBe(0)
        expect(filterRows(rows, 'pago').map((r) => r.month)).toEqual(['2026-09'])
        expect(filterRows(rows, 'todos')).toHaveLength(4)
    })

    it('sem mês de início, nada; o início pode ser até 5 anos antes', () => {
        expect(dasRows({}, '2026-12-05')).toEqual([])
        const options = startOptions('2026-12-05')
        expect(options[0].value).toBe('2026-12')
        expect(options.at(-1).value).toBe('2022-01')
    })

    it('avisa na véspera e no dia, e por 3 dias de atraso; pago não avisa', () => {
        const alerts = dasAlerts({ dasStart: '2026-11', dasPaid: {} }, '2026-12-19', addDays, fmt)
        expect(alerts.map((a) => a.id)).toEqual(['das-2026-11', 'das-atrasado-2026-11'])
        expect(alerts[0]).toMatchObject({ from: '2026-12-19', until: '2026-12-20' })
        expect(dasAlerts({ dasStart: '2026-11', dasPaid: { '2026-11': '2026-12-10' } }, '2026-12-19', addDays, fmt)).toEqual([])
    })
    it('agrupa o que falta pagar (mais antigo primeiro) e marca vários meses como pagos', () => {
        const rows = dasRows(settings, '2026-12-05')
        const groups = dasGroups(rows)
        expect(groups.toPay.map((r) => r.month)).toEqual(['2026-10', '2026-11', '2026-12'])
        expect(groups.late.map((r) => r.month)).toEqual(['2026-10'])
        expect(groups.paid.map((r) => r.month)).toEqual(['2026-09'])
        expect(markPaidAll(settings.dasPaid, groups.late)['2026-10']).toBe('2026-11-20')
    })
})

describe('começo do DAS sem perguntar duas vezes', () => {
    it('usa o mês em que o MEI abriu quando a aba DAS ainda não foi respondida', () => {
        const rows = dasRows({ meiOpened: '2026-10' }, '2026-12-05')
        expect(rows.map((row) => row.month)).toEqual(['2026-12', '2026-11', '2026-10'])
    })

    it('a resposta da aba DAS vale mais que a data de abertura', () => {
        const rows = dasRows({ meiOpened: '2026-01', dasStart: '2026-11' }, '2026-12-05')
        expect(rows.map((row) => row.month)).toEqual(['2026-12', '2026-11'])
    })
})
