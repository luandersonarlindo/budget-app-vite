import { describe, expect, it } from 'vitest'
import { DEFAULT_CATEGORIES, guessCategory, renameLegacyCategory } from './defaultCategories'

describe('tipos de gasto da vida real (RF-09)', () => {
    it('vêm sem limite', () => {
        expect(DEFAULT_CATEGORIES.map((c) => c.name)).toEqual(['Contas da casa', 'Mercado e comida', 'Transporte', 'Dívidas e parcelas', 'Lazer', 'Guardar'])
        expect(DEFAULT_CATEGORIES.every((c) => c.defaultPercent === 0)).toBe(true)
    })

    it('adivinha o tipo pela palavra, com ou sem acento', () => {
        expect(guessCategory('pão', DEFAULT_CATEGORIES)).toBe('mercado')
        expect(guessCategory('Gasolina moto', DEFAULT_CATEGORIES)).toBe('transporte')
        expect(guessCategory('conta de luz', DEFAULT_CATEGORIES)).toBe('casa')
        expect(guessCategory('fatura do cartão', DEFAULT_CATEGORIES)).toBe('dividas')
        expect(guessCategory('presente', DEFAULT_CATEGORIES)).toBeNull()
        expect(guessCategory('carne', DEFAULT_CATEGORIES)).toBeNull()
    })

    it('em quem usa os tipos de antes, cai no tipo antigo equivalente', () => {
        const old = [{ id: 'essenciais' }, { id: 'financeiras' }, { id: 'estilo' }]
        expect(guessCategory('pão', old)).toBe('essenciais')
        expect(guessCategory('cinema', old)).toBe('estilo')
        expect(guessCategory('poupança', old)).toBe('financeiras')
    })

    it('os nomes antigos continuam sendo trocados', () => {
        expect(renameLegacyCategory({ id: 'essenciais', name: 'Gastos Essenciais' }).name).toBe('Essencial')
        expect(renameLegacyCategory({ id: 'estilo', name: 'Meu lazer' }).name).toBe('Meu lazer')
    })
})
