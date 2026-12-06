import { describe, expect, it } from 'vitest'
import { historyRows, homeRows, toCSV } from './proof'

describe('registro que serve de prova (RF-51)', () => {
    it('planilha com ponto e vírgula, aspas e acentos', () => {
        const csv = toCSV([['quem', 'o que fez'], ['Ana', 'lançou a venda "Bolo"; R$ 5']])
        expect(csv).toBe('﻿quem;o que fez\r\nAna;"lançou a venda ""Bolo""; R$ 5"\r\n')
    })

    it('histórico do mais antigo para o mais novo', () => {
        const rows = historyRows([{ at: '2026-12-05T15:00:00Z', who: 'Beto', text: 'b' }, { at: '2026-12-05T14:00:00Z', who: 'Ana', text: 'a' }])
        expect(rows.slice(1).map((row) => row[1])).toEqual(['Ana', 'Beto'])
    })

    it('gastos divididos por data, com quem lançou', () => {
        const rows = homeRows([
            { date: '2026-12-08', month: '2026-12', type: 'Casa', description: 'Gás', value: 120, by: 'b', byName: 'Beto' },
            { date: '2026-12-02', month: '2026-12', type: 'Mercado', description: 'Feira', value: 45.5, by: 'a', byName: 'Ana' }
        ], 'a')
        expect(rows.slice(1)).toEqual([
            ['02/12/2026', '2026-12', 'Mercado', 'Feira', '45,50', 'você'],
            ['08/12/2026', '2026-12', 'Casa', 'Gás', '120,00', 'Beto']
        ])
    })
})
