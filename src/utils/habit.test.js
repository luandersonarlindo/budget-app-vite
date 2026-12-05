import { beforeEach, describe, expect, it } from 'vitest'
import { gapExpense, gapLabel, gapToFill, lastNoteDay, monthPortrait, portraitLines, portraitText, portraitToShow, skipGap } from './habit'

const month = (key, value, expenses) => ({
    id: key, month: key, value,
    categories: [
        { id: 'mercado', name: 'Mercado e comida', expenses: expenses.filter((e) => e.c === 'm') },
        { id: 'casa', name: 'Contas da casa', expenses: expenses.filter((e) => e.c === 'c') }
    ]
})
const e = (c, date, value, extra = {}) => ({ c, date, value, status: 'pago', ...extra })

describe('quanto você gastou nesses dias (RF-56)', () => {
    beforeEach(() => localStorage.clear())
    const dez = month('2026-12', 2000, [e('m', '2026-12-11', 50), e('c', '2026-12-20', 650, { recurring: true }), e('m', '2026-12-15', 9)])

    it('pergunta pelos dias entre a última anotação e ontem', () => {
        const gap = gapToFill(dez, [dez], '2026-12-18')
        expect(gap).toEqual({ start: '2026-12-16', end: '2026-12-17', days: 2 })
        expect(gapLabel(gap)).toBe('Gastos de 16 a 17/12')
        expect(gapExpense(gap, 120.456)).toEqual({ description: 'Gastos de 16 a 17/12', value: 120.46, date: '2026-12-17', status: 'pago' })
    })

    it('conta fixa e parcela não contam como anotação; anotar hoje não esconde a pergunta', () => {
        const withToday = month('2026-12', 2000, [e('m', '2026-12-11', 50), e('m', '2026-12-18', 5), e('c', '2026-12-16', 99, { installment: { number: 1, total: 3 } })])
        expect(lastNoteDay([withToday], '2026-12-18')).toBe('2026-12-11')
        expect(gapToFill(withToday, [withToday], '2026-12-18').start).toBe('2026-12-12')
    })

    it('um dia só, mês que não é o de hoje ou quem nunca anotou: não pergunta', () => {
        expect(gapToFill(dez, [dez], '2026-12-17')).toBeNull()
        expect(gapToFill(dez, [dez], '2027-01-05')).toBeNull()
        const vazio = month('2026-12', 2000, [])
        expect(gapToFill(vazio, [vazio], '2026-12-18')).toBeNull()
    })

    it('na virada, começa no dia 1º e olha o mês anterior', () => {
        const nov = month('2026-11', 2000, [e('m', '2026-11-28', 30)])
        const dez1 = month('2026-12', 2000, [])
        expect(gapToFill(dez1, [nov, dez1], '2026-12-04')).toEqual({ start: '2026-12-01', end: '2026-12-03', days: 3 })
    })

    it('"Pular" vale até o fim daquele intervalo', () => {
        skipGap(gapToFill(dez, [dez], '2026-12-18'))
        expect(gapToFill(dez, [dez], '2026-12-18')).toBeNull()
        expect(gapToFill(dez, [dez], '2026-12-20')).toEqual({ start: '2026-12-16', end: '2026-12-19', days: 4 })
    })
})

describe('retrato do mês (RF-57)', () => {
    beforeEach(() => localStorage.clear())
    const nov = month('2026-11', 2000, [e('m', '2026-11-03', 900)])
    const dez = month('2026-12', 2000, [e('m', '2026-12-03', 500), e('c', '2026-12-05', 700), e('c', '2026-12-09', 10, { status: 'nao_pago' })])

    it('entrou, gastou, sobrou, onde mais foi e o mês anterior', () => {
        const p = monthPortrait([nov, dez], '2026-12')
        expect(p).toMatchObject({ income: 2000, spent: 1200, left: 800, top: { name: 'Contas da casa', value: 700 }, previous: { month: '2026-11', spent: 900 } })
        expect(portraitLines(p).join(' ').replace(/\s/g, ' ')).toBe('Dezembro fechou: entrou R$ 2.000,00, gastou R$ 1.200,00. Sobrou R$ 800,00. Onde mais foi: Contas da casa (R$ 700,00). Em novembro você gastou R$ 900,00 (R$ 300,00 a mais agora).')
        expect(portraitText(p)).toContain('📒 Meu mês de dezembro')
    })

    it('sem culpa quando passa do que entrou', () => {
        const p = monthPortrait([month('2026-12', 1000, [e('m', '2026-12-03', 1250)])], '2026-12')
        expect(portraitLines(p)[1].replace(/\s/g, ' ')).toBe('Passou R$ 250,00 do que entrou.')
    })

    it('aparece nos 10 primeiros dias, até fechar', () => {
        expect(portraitToShow([nov, dez], '2027-01-03').month).toBe('2026-12')
        expect(portraitToShow([nov, dez], '2027-01-11')).toBeNull()
        expect(portraitToShow([nov, dez], '2027-01-03', '2026-12')).toBeNull()
        expect(portraitToShow([nov], '2027-01-03')).toBeNull()
    })
})
