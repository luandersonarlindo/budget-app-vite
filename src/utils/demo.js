// "Testar com um exemplo" sem criar conta (RF-07). Na série 2, 6 de 16 desistiam na vitrine
// porque não dava para ver o app antes de criar a conta.
//
// Segurança dos dados: o exemplo usa as mesmas chaves do app, então só abre num aparelho
// VAZIO (sem lançamentos e sem conta dona). Ao sair, ao criar a conta ou ao entrar numa conta,
// os dados de mentira são apagados (leaveDemo), antes de qualquer conta tomar posse do aparelho.
import { DEFAULT_CATEGORIES } from './defaultCategories'
import { monthKey, monthLabel } from './months'
import { hasUserData } from './backup'
import { notifyDataReplaced } from './dataEvents'

const FLAG = 'demoMode'
const KEYS = ['budgets', 'categories', 'businessPeriods', 'businessSettings', 'goals', 'activeModule', 'autoMonthDone', 'lastBackupAt', 'protectionOffers']

export function inDemo() {
    try {
        return localStorage.getItem(FLAG) === '1'
    } catch {
        return false
    }
}

// Só num aparelho sem lançamentos e sem dono (ninguém entrou numa conta aqui).
export function canStartDemo() {
    try {
        return inDemo() || (!hasUserData() && !localStorage.getItem('dataOwner'))
    } catch {
        return false
    }
}

function iso(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function demoData(now = new Date()) {
    const key = monthKey(now)
    const day = (d) => iso(new Date(now.getFullYear(), now.getMonth(), d))
    const e = (id, description, value, d, status = 'pago', extra = {}) => ({ id: `ex-${id}`, description, value, date: day(d), status, ...extra })
    const expenses = {
        casa: [e(1, 'Aluguel', 650, 5, 'pago', { recurring: true }), e(2, 'Luz', 142.3, 10, 'pago', { recurring: true }), e(3, 'Internet', 99.9, 20, 'pendente', { recurring: true })],
        mercado: [e(4, 'Mercado do mês', 380, 3), e(5, 'Feira', 62.5, 8), e(6, 'Padaria', 48, 12)],
        transporte: [e(7, 'Passagem de ônibus', 88, 2)],
        dividas: [e(8, 'Geladeira', 180, 15, 'pendente', { installment: { number: 3, total: 10 } })],
        lazer: [e(9, 'Pizza no sábado', 55, 9)],
        guardar: []
    }
    const budget = {
        id: 'exemplo-mes',
        name: monthLabel(key),
        month: key,
        value: 2000,
        categories: DEFAULT_CATEGORIES.map((category) => ({ ...category, percent: 0, expenses: expenses[category.id] || [] }))
    }
    const period = {
        id: 'exemplo-negocio',
        name: monthLabel(key),
        incomes: [
            { id: 'ex-v1', description: 'Bolo de pote (10)', value: 80, date: day(4), status: 'recebido', customer: '', phone: '' },
            { id: 'ex-v2', description: 'Marmitas (3)', value: 54, date: day(9), status: 'a_receber', customer: 'Joana', phone: '' },
            { id: 'ex-v3', description: 'Encomenda de aniversário', value: 150, date: day(11), status: 'recebido', customer: '', phone: '' }
        ],
        expenses: [
            { id: 'ex-g1', description: 'Leite condensado e chocolate', value: 96, date: day(3) },
            { id: 'ex-g2', description: 'Potes e embalagens', value: 35, date: day(3) }
        ]
    }
    return { budgets: [budget], categories: DEFAULT_CATEGORIES, businessPeriods: [period] }
}

export function startDemo(now = new Date()) {
    if (!canStartDemo()) return false
    const data = demoData(now)
    localStorage.setItem('budgets', JSON.stringify(data.budgets))
    localStorage.setItem('categories', JSON.stringify(data.categories))
    localStorage.setItem('businessPeriods', JSON.stringify(data.businessPeriods))
    localStorage.setItem('activeModule', 'budget')
    localStorage.setItem(FLAG, '1')
    return true
}

// Apaga tudo o que o exemplo criou ou mudou. Não faz nada fora do exemplo.
export function leaveDemo() {
    if (!inDemo()) return false
    KEYS.forEach((key) => localStorage.removeItem(key))
    localStorage.removeItem(FLAG)
    notifyDataReplaced()
    return true
}
