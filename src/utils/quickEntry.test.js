import { describe, expect, it } from 'vitest'
import { parseBusinessPhrase, parseQuickEntry } from './quickEntry'

describe('parseQuickEntry (lançamento rápido de casa)', () => {
    it.each([
        ['mercado 52,30', 'mercado', 52.3],
        ['gás 115 reais', 'gás', 115],
        ['aluguel 1.250,00', 'aluguel', 1250],
        ['R$ 30 farmácia', 'farmácia', 30],
        ['uber 23.90', 'uber', 23.9]
    ])('"%s" vira %s de %s', (text, description, value) => {
        expect(parseQuickEntry(text)).toEqual({ description, value })
    })

    it('sem número fica sem valor', () => {
        expect(parseQuickEntry('padaria')).toEqual({ description: 'padaria', value: null })
    })
})

describe('parseBusinessPhrase (frase longa do negócio, RF-12)', () => {
    it.each([
        ['vendi 3 marmitas de 18 pra Joana fiado', { kind: 'venda', description: '3 marmitas', value: 54, fiado: true, customer: 'Joana' }],
        ['vendi três marmitas de 18 pra joana fiado', { kind: 'venda', description: '3 marmitas', value: 54, fiado: true, customer: 'Joana' }],
        ['paguei 120 de gás', { kind: 'gasto', description: 'Gás', value: 120, fiado: false, customer: '' }],
        ['bolo de pote 15', { kind: null, description: 'Bolo de pote', value: 15, fiado: false, customer: '' }],
        ['vendi 2 bolos a 15,50 pra dona Maria', { kind: 'venda', description: '2 bolos', value: 31, fiado: false, customer: 'Dona Maria' }],
        ['vendi um corte de cabelo 30 reais fiado pro Zé', { kind: 'venda', description: 'Corte de cabelo', value: 30, fiado: true, customer: 'Zé' }],
        ['comprei farinha 1.250,00', { kind: 'gasto', description: 'Farinha', value: 1250, fiado: false, customer: '' }]
    ])('"%s"', (text, expected) => {
        expect(parseBusinessPhrase(text)).toEqual(expected)
    })

    it('gasto não ganha cliente', () => {
        expect(parseBusinessPhrase('paguei 50 pra Joana').customer).toBe('')
    })
})
