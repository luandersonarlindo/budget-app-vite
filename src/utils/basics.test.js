import { describe, expect, it } from 'vitest'
import { addMonthsISO, formatDate } from './dates'
import { addMonthsKey, budgetMonth, monthKey, monthLabel, monthName } from './months'
import { formatCurrency, maskCurrency, parseUserValue } from './formatters'
import { calculateTotalSpent, getBillsSummary, isExpenseCounted } from './expenseCalculations'
import { paginateLIFO } from './pagination'
import { getProgressColor } from './progressColor'
import { renameLegacyCategory } from './defaultCategories'
import { moneyToSpeech, textToSpeech } from './speech'

describe('datas e meses', () => {
    it('soma meses mantendo o dia ou usando o último dia do mês', () => {
        expect(addMonthsISO('2026-01-31', 1)).toBe('2026-02-28')
        expect(addMonthsISO('2026-11-15', 2)).toBe('2027-01-15')
        expect(addMonthsISO(null, 1)).toBeNull()
        expect(formatDate('2026-11-05')).toBe('05/11/2026')
        expect(formatDate('')).toBe('')
    })

    it('nomes e chaves de mês', () => {
        expect(monthKey(new Date(2026, 10, 27))).toBe('2026-11')
        expect(addMonthsKey('2026-12', 1)).toBe('2027-01')
        expect(monthLabel('2026-11')).toBe('Novembro 2026')
        expect(monthName('2026-03')).toBe('Março')
    })

    it('descobre o mês de orçamentos antigos pelas datas dos gastos', () => {
        expect(budgetMonth({ month: '2026-10' })).toBe('2026-10')
        expect(budgetMonth({ categories: [{ expenses: [{ date: '2026-09-01' }, { date: '2026-09-20' }, { date: '2026-08-31' }] }] })).toBe('2026-09')
        expect(budgetMonth({ categories: [] })).toBeNull()
    })
})

describe('valores em reais', () => {
    it('formata, mascara e lê o que a pessoa digitou', () => {
        expect(formatCurrency(1518.5)).toMatch(/^R\$\s1\.518,50$/)
        expect(maskCurrency('151850')).toBe('1.518,50')
        expect(maskCurrency('')).toBe('0,00')
        expect(parseUserValue('1.518,50')).toBe(1518.5)
    })

    it('fala os valores por extenso (RF-13)', () => {
        expect(moneyToSpeech(52.3)).toBe('52 reais e 30 centavos')
        expect(moneyToSpeech(1)).toBe('1 real')
        expect(moneyToSpeech(0.01)).toBe('1 centavo')
        expect(moneyToSpeech(1518)).toBe('1.518 reais')
        expect(textToSpeech(`✓ Anotado: mercado · ${formatCurrency(52.3)}`)).toBe('Anotado: mercado. 52 reais e 30 centavos')
        expect(textToSpeech(`Sobra ${formatCurrency(-120)}`)).toBe('Sobra menos 120 reais')
    })
})

describe('contas do mês', () => {
    const budget = { value: 1000, categories: [{ expenses: [
        { value: 100, date: '2026-11-20' },
        { value: 50, date: '2026-11-30', status: 'pendente' },
        { value: 70, date: '2026-12-10', status: 'pendente' },
        { value: 30, status: 'pago' },
        { value: 999, status: 'nao_pago' }
    ] }] }

    it('separa vencidas, próximas 7 dias e o que falta pagar', () => {
        const summary = getBillsSummary(budget, '2026-11-27')
        expect(summary.vencidas.map((e) => e.value)).toEqual([100])
        expect(summary.proximas.map((e) => e.value)).toEqual([50])
        expect(summary.aPagar).toBe(220)
        expect(summary.quantidadeAPagar).toBe(3)
        expect(summary.sobra).toBe(750)
    })

    it('gasto cancelado não conta', () => {
        expect(isExpenseCounted({ status: 'nao_pago' })).toBe(false)
        expect(calculateTotalSpent(budget.categories[0].expenses)).toBe(250)
    })
})

describe('outros utilitários', () => {
    it('paginação mostra os mais novos primeiro', () => {
        expect(paginateLIFO([1, 2, 3, 4, 5], 1, 2)).toEqual({ pageItems: [5, 4], totalPages: 3, safePage: 1 })
        expect(paginateLIFO([1, 2, 3], 9, 2).safePage).toBe(2)
    })

    it('cor da barra pelo percentual gasto', () => {
        expect(getProgressColor(95)).toContain('red')
        expect(getProgressColor(75)).toContain('yellow')
        expect(getProgressColor(10)).toContain('emerald')
    })

    it('renomeia categorias antigas só se a pessoa não mudou o nome', () => {
        expect(renameLegacyCategory({ id: 'essenciais', name: 'Gastos Essenciais' }).name).toBe('Essencial')
        expect(renameLegacyCategory({ id: 'essenciais', name: 'Casa' }).name).toBe('Casa')
    })
})
