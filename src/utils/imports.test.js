import { describe, expect, it } from 'vitest'
import { isAlreadyInBudget, parseAmount, parseBankStatement, parseStatementDate } from './bankStatement'
import { dailyReminderICS } from './calendar'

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



    it('lembrete diário no horário escolhido, a partir de amanhã se a hora já passou (RF-54)', () => {
        const ics = dailyReminderICS('https://exemplo/app', 19, new Date(2026, 11, 4, 20))
        expect(ics).toContain('RRULE:FREQ=DAILY')
        expect(ics).toContain('DTSTART:20261205T190000')
        expect(ics).toContain('SUMMARY:Lembrete do Budget App')
        expect(dailyReminderICS('x', 8, new Date(2026, 11, 4, 7))).toContain('DTSTART:20261204T080000')
    })

})

describe('mais bancos e planilha (RF-21, RF-62)', () => {
    it('BB: valor sem sinal com "Tipo Lançamento" e linhas de saldo', () => {
        const csv = [
            '"Data","Lançamento","Detalhes","N° documento","Valor","Tipo Lançamento"',
            '"01/11/2026","Saldo Anterior","","","1.000,00",""',
            '"03/11/2026","Pix - Enviado","Padaria Sol","123","12,50","Saída"',
            '"04/11/2026","Pix - Recebido","Maria","124","200,00","Entrada"',
            '"05/11/2026","S A L D O","","","1.187,50",""'
        ].join('\n')
        expect(parseBankStatement(csv)).toEqual({ expenses: [{ date: '2026-11-03', description: 'Pix - Enviado - Padaria Sol', value: 12.5 }], ignored: 1 })
    })

    it('Itaú: sem cabeçalho, data;descrição;valor', () => {
        const txt = '03/11/2026;PAG BOLETO LUZ;-142,30\n04/11/2026;PIX RECEBIDO;500,00\n05/11/2026;SALDO DO DIA;1.000,00'
        expect(parseBankStatement(txt)).toEqual({ expenses: [{ date: '2026-11-03', description: 'PAG BOLETO LUZ', value: 142.3 }], ignored: 1 })
    })

    it('OFX: só as saídas', () => {
        const ofx = `OFXHEADER:100
<OFX><BANKMSGSRSV1><STMTTRNRS><STMTRS><BANKTRANLIST>
<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20261103120000[-3:BRT]<TRNAMT>-52.30<MEMO>MERCADO BOM PRECO</STMTTRN>
<STMTTRN><TRNTYPE>CREDIT<DTPOSTED>20261104<TRNAMT>300.00<MEMO>SALARIO</STMTTRN>
</BANKTRANLIST></STMTRS></STMTTRNRS></BANKMSGSRSV1></OFX>`
        expect(parseBankStatement(ofx)).toEqual({ expenses: [{ date: '2026-11-03', description: 'MERCADO BOM PRECO', value: 52.3 }], ignored: 1 })
    })

    it('planilha simples: valores positivos são gastos; data curta e colunas com outros nomes', () => {
        const csv = 'Dia;O que foi;Quanto\n5/11/26;Gás;120\n06/11/2026;Feira;45,50'
        expect(parseBankStatement(csv)).toEqual({ expenses: [
            { date: '2026-11-05', description: 'Gás', value: 120 },
            { date: '2026-11-06', description: 'Feira', value: 45.5 }
        ], ignored: 0 })
    })

    it('datas impossíveis não passam', () => {
        expect(parseStatementDate('32/13/2026')).toBeNull()
        expect(parseStatementDate('5/1/26')).toBe('2026-01-05')
    })
})

describe('cópia antiga de um módulo só', () => {
    it('vira uma cópia parcial, que só junta', async () => {
        const { parseBackup } = await import('./backup')
        const periods = parseBackup(JSON.stringify([{ id: 'p', name: 'Dez', incomes: [], expenses: [] }]))
        expect(periods).toMatchObject({ partial: true, data: { businessPeriods: [{ id: 'p' }], budgets: [] } })
        expect(parseBackup(JSON.stringify([{ id: 'b', categories: [] }])).data.budgets).toHaveLength(1)
        expect(() => parseBackup('[{"x":1}]')).toThrow()
    })
})
