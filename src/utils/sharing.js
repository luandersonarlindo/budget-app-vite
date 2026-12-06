// Regras do uso compartilhado (passo 8), sem rede nem armazenamento: testadas em sharing.test.js.
import { budgetMonth } from './months'
import { formatCurrency } from './formatters'

export const ROLE_LABELS = {
    dono: 'Quem criou',
    parceiro: 'Divide a casa',
    socio: 'Sócio ou sócia: vê tudo',
    caixa: 'Caixa: só lança vendas',
    contador: 'Contador ou contadora: só lê'
}

// O que cada papel vê: aparece no convite, antes de enviar (S2-9, recomendação 4).
export const ROLE_SEES = {
    parceiro: 'Vai ver só os gastos que cada um marcar como "Dividido". Os outros continuam só de quem lançou.',
    socio: 'Vai ver tudo do negócio: vendas, gastos, lucro, fiado e retirada. O que for lançado, mudado ou apagado fica no histórico, que ninguém apaga.',
    caixa: 'Não vai ver o resultado, o lucro, o fiado nem o que é tirado para casa.',
    contador: 'Vai ver vendas, gastos, lucro e o histórico do negócio, e baixar a planilha. Não consegue mudar nada nem ver o dinheiro da casa.'
}

// O que o convite diz que a pessoa vai fazer.
export function inviteWhat(kind, role) {
    if (kind === 'casa') return 'dividir os gastos da casa'
    if (role === 'caixa') return 'lançar as vendas do negócio'
    if (role === 'contador') return 'ler as contas do negócio'
    return 'cuidar do negócio junto'
}

// ---- Casa: cada pessoa manda só os próprios gastos marcados como "Dividido" ----
export function myEntries(budgets, spaceId, userId, myName) {
    const out = []
    ;(budgets || []).forEach((budget) => {
        const month = budgetMonth(budget)
        if (!month) return
        ;(budget.categories || []).forEach((category) => {
            ;(category.expenses || []).forEach((expense) => {
                if (expense.shared !== spaceId) return
                out.push({
                    id: expense.id, month, type: category.name || '', description: expense.description || '',
                    value: Math.round(Number(expense.value || 0) * 100) / 100, date: expense.date || null, by: userId, byName: myName
                })
            })
        })
    })
    return out.sort((a, b) => String(a.id).localeCompare(String(b.id)))
}

// Junta os da outra pessoa (como estão no servidor) com os meus de agora. Quem lançou é dono do lançamento.
export function buildHomeDoc(remoteDoc, mine, userId) {
    const others = (remoteDoc?.entries || []).filter((entry) => entry.by !== userId)
    return { entries: [...others, ...mine].sort((a, b) => String(a.id).localeCompare(String(b.id))) }
}

export function sameEntries(a, b) {
    return JSON.stringify(a || []) === JSON.stringify(b || [])
}

// Os gastos divididos de um mês, por data. Sem placar de quem gastou mais (RF-47).
export function monthShared(entries, month) {
    const list = (entries || []).filter((entry) => entry.month === month)
        .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')))
    return { list, total: Math.round(list.reduce((sum, entry) => sum + Number(entry.value || 0), 0) * 100) / 100 }
}

// ---- Negócio: o histórico (RF-46) sai da diferença entre o que estava no servidor e o que vai subir ----
const money = (value) => formatCurrency(Number(value || 0))
const label = (item, kind) => `${kind === 'incomes' ? 'a venda' : 'o gasto'} "${item.description || 'sem nome'}" (${money(item.value)})`

export function businessChanges(before, after) {
    const changes = []
    const oldPeriods = new Map((before?.businessPeriods || []).map((period) => [period.id, period]))
    const newPeriods = new Map((after?.businessPeriods || []).map((period) => [period.id, period]))
    newPeriods.forEach((period, id) => {
        const old = oldPeriods.get(id)
        if (!old) {
            changes.push(`criou o período "${period.name}"`)
        } else if (old.name !== period.name) {
            changes.push(`mudou o nome do período "${old.name}" para "${period.name}"`)
        }
        ;['incomes', 'expenses'].forEach((kind) => {
            const was = new Map((old?.[kind] || []).map((item) => [item.id, item]))
            ;(period[kind] || []).forEach((item) => {
                const prev = was.get(item.id)
                if (!prev) {
                    if (old) changes.push(`lançou ${label(item, kind)} em ${period.name}`)
                    return
                }
                const parts = []
                if (Number(prev.value) !== Number(item.value)) parts.push(`valor de ${money(prev.value)} para ${money(item.value)}`)
                if ((prev.description || '') !== (item.description || '')) parts.push(`nome de "${prev.description || ''}" para "${item.description || ''}"`)
                if ((prev.status || '') !== (item.status || '')) parts.push(`situação de "${prev.status || '-'}" para "${item.status || '-'}"`)
                if (parts.length > 0) changes.push(`mudou ${label(prev, kind)} em ${period.name}: ${parts.join('; ')}`)
            })
            was.forEach((item, itemId) => {
                if (!(period[kind] || []).some((entry) => entry.id === itemId)) changes.push(`apagou ${label(item, kind)} em ${period.name}`)
            })
        })
        if (!old) {
            const count = (period.incomes || []).length + (period.expenses || []).length
            if (count > 0) changes.push(`trouxe ${count} lançamento${count === 1 ? '' : 's'} para o período "${period.name}"`)
        }
    })
    oldPeriods.forEach((period, id) => {
        if (newPeriods.has(id)) return
        const count = (period.incomes || []).length + (period.expenses || []).length
        changes.push(`apagou o período "${period.name}"${count > 0 ? ` com ${count} lançamento${count === 1 ? '' : 's'}` : ''}`)
    })
    return changes
}

// Os ids que existiam na última sincronização (a "base" da junção de três lados).
export function baseIds(periods) {
    const list = periods || []
    return {
        periods: list.map((period) => period.id),
        items: list.flatMap((period) => [...(period.incomes || []), ...(period.expenses || [])].map((item) => item.id))
    }
}

// Junta o negócio deste aparelho com o do servidor mantendo os ids (a junção da cópia, mergeImported,
// dá ids novos ao que chega, e o histórico veria "apagou" e "criou" o mesmo período).
// O que existe nos dois lados fica com a versão deste aparelho.
// Com a base (os ids da última sincronização, D7 opção C), o que um lado apagou não volta:
// - estava na base e falta de um lado: foi apagado, e sai;
// - não estava na base: é novo, e entra.
// Um período apagado de um lado continua se o outro lançou algo novo nele, para nada novo se perder.
// Sem a base (aparelho que sincronizou antes desta regra), vale o jeito antigo: junta tudo.
export function mergePeriods(local, remote, base = null) {
    const byId = (list) => new Map((list || []).map((item) => [item.id, item]))
    const knownPeriods = new Set(base?.periods || [])
    const knownItems = new Set(base?.items || [])
    const keepOnlyOneSide = (id, known) => !base || !known.has(id)
    const joinList = (mine, theirs) => {
        const mineIds = byId(mine)
        const theirIds = byId(theirs)
        return [
            ...(mine || []).filter((item) => theirIds.has(item.id) || keepOnlyOneSide(item.id, knownItems)),
            ...(theirs || []).filter((item) => !mineIds.has(item.id) && keepOnlyOneSide(item.id, knownItems))
        ]
    }
    const hasNew = (period) => [...(period.incomes || []), ...(period.expenses || [])].some((item) => !knownItems.has(item.id))
    const mine = byId(local)
    const theirs = byId(remote)
    const out = []
    ;(local || []).forEach((period) => {
        const other = theirs.get(period.id)
        if (other) {
            out.push({ ...other, ...period, incomes: joinList(period.incomes, other.incomes), expenses: joinList(period.expenses, other.expenses) })
        } else if (keepOnlyOneSide(period.id, knownPeriods) || hasNew(period)) {
            out.push(period)
        }
    })
    ;(remote || []).forEach((period) => {
        if (!mine.has(period.id) && (keepOnlyOneSide(period.id, knownPeriods) || hasNew(period))) out.push(period)
    })
    return out
}

// ---- Caixa (RF-48): as vendas que chegaram entram no período mais recente ----
export function applySales(periods, sales, newPeriodName = 'Vendas do caixa') {
    const valid = (sales || []).filter((sale) => sale?.id && Number(sale.value) > 0)
    if (valid.length === 0) return { periods: periods || [], added: [] }
    const list = [...(periods || [])]
    if (list.length === 0) list.push({ id: `caixa-${valid[0].id}`, name: newPeriodName, incomes: [], expenses: [] })
    const target = { ...list[list.length - 1] }
    const existing = new Set(list.flatMap((period) => (period.incomes || []).map((income) => income.id)))
    const added = valid.filter((sale) => !existing.has(sale.id)).map((sale) => ({
        id: sale.id,
        description: String(sale.description || 'Venda').slice(0, 120),
        value: Math.round(Number(sale.value) * 100) / 100,
        date: /^\d{4}-\d{2}-\d{2}$/.test(sale.date || '') ? sale.date : null,
        status: 'recebido',
        customer: '',
        phone: '',
        ...(['dinheiro', 'pix', 'cartao'].includes(sale.payment) ? { payment: sale.payment } : {}),
        cashier: String(sale.byName || '').slice(0, 80)
    }))
    target.incomes = [...(target.incomes || []), ...added]
    list[list.length - 1] = target
    return { periods: list, added, periodName: target.name }
}

// Link do convite. O código não vai mais no link (D7, opção C): quem convida diz o código por
// telefone ou pessoalmente. Links antigos com ".CÓDIGO" depois do id ainda abrem.
export function inviteLink(origin, inviteId) {
    return `${origin}/dashboard#convite=${inviteId}`
}

export function parseInviteHash(hash) {
    const match = /convite=([0-9a-f-]{36})(?:\.([0-9A-Z]+))?/i.exec(hash || '')
    return match ? { id: match[1].toLowerCase(), code: match[2] || null } : null
}

export function inviteMessage({ kind, role, ownerName, link }) {
    const code = role === 'caixa' ? '' : ` Para entrar, ${ownerName} vai dizer um código para você, por telefone ou pessoalmente.`
    return `${ownerName} chamou você para ${inviteWhat(kind, role)} no Budget App. ${ROLE_SEES[role]}${code} Abra este link (vale 7 dias e uma vez só): ${link}`
}
