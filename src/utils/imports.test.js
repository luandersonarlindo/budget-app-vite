import { describe, expect, it } from 'vitest'
import { isAlreadyInBudget, parseAmount, parseBankStatement, parseStatementDate } from './bankStatement'
import { billsICS, countFixedBillsWithDate, dailyReminderICS, nextSundayEvening, weeklyReminderICS } from './calendar'

describe('extrato do banco (CSV)', () => {
    it('lê valores e datas nos formatos dos bancos', () => {
        expect(parseAmount('1.234,56')).toBe(1234.56)
        expect(parseAmount('-1234.56')).toBe(-1234.56)
        expect(parseAmount('(12,00)')).toBe(-12)
        expect(parseAmount('R$ 12,00')).toBe(12)
        expect(parseStatementDate('05/11/2026')).toBe('2026-11-05')
        expect(parseStatementDate('2026-11-05')).toBe('2026-11-05')
        expect(parseStatementDate('ontem')).toBeNull()
    })

    it('extrato de conta: só as saídas viram gasto', () => {
        const csv = 'Data,Valor,Identificador,Descrição\n01/11/2026,-52.30,x,Mercado\n02/11/2026,1500.00,y,Salário\n'
        expect(parseBankStatement(csv)).toEqual({ expenses: [{ date: '2026-11-01', description: 'Mercado', value: 52.3 }], ignored: 1 })
    })

    it('fatura de cartão: compras viram gasto e o pagamento é ignorado', () => {
        const csv = 'date,title,amount\n2026-11-03,Padaria,12.50\n2026-11-10,Pagamento recebido,-500\n'
        expect(parseBankStatement(csv)).toEqual({ expenses: [{ date: '2026-11-03', description: 'Padaria', value: 12.5 }], ignored: 1 })
    })

    it('avisa quando não é um extrato', () => {
        expect(() => parseBankStatement('a;b\n1;2')).toThrow(/Não consegui ler/)
    })

    it('reconhece gasto que já está no mês', () => {
        const budget = { categories: [{ expenses: [{ date: '2026-11-01', value: 52.3, description: ' mercado ' }] }] }
        expect(isAlreadyInBudget({ date: '2026-11-01', value: 52.3, description: 'Mercado' }, budget)).toBe(true)
    })
})

describe('lembretes na agenda (.ics, RF-29)', () => {
    it('próximo domingo às 19h', () => {
        const sunday = nextSundayEvening(new Date(2026, 10, 27, 10))
        expect([sunday.getDay(), sunday.getDate(), sunday.getHours()]).toEqual([0, 29, 19])
        expect(nextSundayEvening(new Date(2026, 10, 29, 20)).getDate()).toBe(6)
    })

    it('lembrete semanal recorrente', () => {
        const ics = weeklyReminderICS('https://exemplo/app', new Date(2026, 10, 27, 10))
        expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=SU')
        expect(ics).toContain('DTSTART:20261129T190000')
        expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true)
    })

    it('um evento por conta fixa com data, avisando 1 dia antes', () => {
        const budget = { categories: [{ expenses: [
            { id: 'a', description: 'Aluguel, casa', recurring: true, date: '2026-11-10' },
            { id: 'b', description: 'Mercado', date: '2026-11-03' },
            { id: 'c', description: 'Sem data', recurring: true }
        ] }] }
        const ics = billsICS(budget, 'https://exemplo/app', { detailed: true })
        expect(countFixedBillsWithDate(budget)).toBe(1)
        expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1)
        expect(ics).toContain('RRULE:FREQ=MONTHLY;BYMONTHDAY=10')
        expect(ics).toContain('SUMMARY:Vence hoje: Aluguel\\, casa')
        expect(ics).toContain('TRIGGER:-P1D')
        expect(billsICS({ categories: [] }, 'x')).toBeNull()
    })

    it('lembrete diário no horário escolhido, a partir de amanhã se a hora já passou (RF-54)', () => {
        const ics = dailyReminderICS('https://exemplo/app', 19, new Date(2026, 11, 4, 20))
        expect(ics).toContain('RRULE:FREQ=DAILY')
        expect(ics).toContain('DTSTART:20261205T190000')
        expect(ics).toContain('SUMMARY:Lembrete do Budget App')
        expect(dailyReminderICS('x', 8, new Date(2026, 11, 4, 7))).toContain('DTSTART:20261204T080000')
    })

    it('por padrão o lembrete não diz o nome da conta (RF-53)', () => {
        const budget = { categories: [{ expenses: [{ id: 'a', description: 'Aluguel', recurring: true, date: '2026-11-10' }] }] }
        const ics = billsICS(budget, 'https://exemplo/app')
        expect(ics).toContain('SUMMARY:Lembrete do Budget App')
        expect(ics).not.toContain('Aluguel')
        expect(weeklyReminderICS('https://exemplo/app')).not.toContain('gastos')
        expect(weeklyReminderICS('https://exemplo/app', new Date(), { detailed: true })).toContain('SUMMARY:Anotar os gastos da semana')
    })
})
