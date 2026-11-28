import { describe, expect, it } from 'vitest'
import { importSummary, mergeBackupData, mergeImported } from './importMerge'

const nov = (expenses) => ({ id: 'n1', name: 'Novembro 2026', month: '2026-11', categories: [{ id: 'essenciais', name: 'Essencial', expenses }] })

describe('juntar cópias lançamento por lançamento (RF-34)', () => {
    it('cópia igual é pulada', () => {
        const result = mergeImported([nov([{ id: 'a', description: 'Luz', value: 90 }])], [nov([{ id: 'zz', description: 'Luz', value: 90 }])], 'budgets')
        expect(result).toMatchObject({ toAdd: [], toUpdate: [], skipped: 1 })
    })

    it('mês com o mesmo nome recebe só os gastos que faltam, sem criar "(importado)"', () => {
        const mine = nov([{ id: 'a', description: 'Luz', value: 90 }])
        const theirs = nov([{ id: 'x', description: 'Luz', value: 90 }, { id: 'y', description: 'Mercado', value: 52.3 }])
        const result = mergeImported([mine], [theirs], 'budgets')
        expect(result.toAdd).toEqual([])
        expect(result.entriesAdded).toBe(1)
        expect(result.toUpdate[0].item.categories[0].expenses.map((e) => e.description)).toEqual(['Luz', 'Mercado'])
        expect(importSummary(result, 'mês', 'meses')).toBe('1 lançamento juntado a 1 mês que você já tinha.')
    })

    it('mês novo entra inteiro, com IDs novos', () => {
        const result = mergeImported([], [nov([{ id: 'a', description: 'Luz', value: 90 }])], 'budgets')
        expect(result.toAdd).toHaveLength(1)
        expect(result.toAdd[0].id).not.toBe('n1')
        expect(result.toAdd[0].categories[0].id).toBe('essenciais')
    })

    it('recusa arquivo sem lista', () => {
        expect(() => mergeImported([], { nada: true }, 'budgets')).toThrow(/formato esperado/)
    })

    it('junta os três módulos de uma cópia completa', () => {
        const { data } = mergeBackupData(
            { budgets: [], businessPeriods: [{ id: 'p', name: 'Nov', incomes: [{ id: 'i', description: 'Bolo', value: 10 }], expenses: [] }], categories: [{ id: 'essenciais' }] },
            { budgets: [nov([])], businessPeriods: [{ id: 'q', name: 'Nov', incomes: [{ id: 'j', description: 'Doce', value: 5 }], expenses: [] }], categories: [{ id: 'essenciais' }, { id: 'nova' }] }
        )
        expect(data.budgets).toHaveLength(1)
        expect(data.businessPeriods[0].incomes.map((i) => i.description)).toEqual(['Bolo', 'Doce'])
        expect(data.categories.map((c) => c.id)).toEqual(['essenciais', 'nova'])
    })
})
