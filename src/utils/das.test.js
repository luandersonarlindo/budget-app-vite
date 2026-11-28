import { describe, expect, it } from 'vitest'
import { dasStatus, readDasPaid, setDasPaid } from './das'

describe('DAS do MEI (RF-22)', () => {
    it.each([
        ['2026-11-17', 'a-vencer', 3],
        ['2026-11-20', 'vence-hoje', 0],
        ['2026-11-27', 'atrasado', -7]
    ])('em %s está %s', (today, state, daysLeft) => {
        expect(dasStatus(today)).toMatchObject({ month: today.slice(0, 7), due: `${today.slice(0, 7)}-20`, state, daysLeft })
    })

    it('marcado como pago vale só para aquele mês', () => {
        setDasPaid('2026-11', true)
        expect(readDasPaid()).toEqual(['2026-11'])
        expect(dasStatus('2026-11-27', readDasPaid()).state).toBe('pago')
        expect(dasStatus('2026-12-27', readDasPaid()).state).toBe('atrasado')
        setDasPaid('2026-11', false)
        expect(readDasPaid()).toEqual([])
    })

    it('lê lixo no armazenamento como lista vazia', () => {
        localStorage.setItem('dasPaid', '{quebrado')
        expect(readDasPaid()).toEqual([])
    })
})
