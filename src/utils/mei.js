// Teto do MEI e tipo da venda (RF-25).
// Limite em vigor: R$ 81.000 por ano (R$ 6.750 por mês de atividade no ano em que abriu).
// Se o limite mudar por lei, troque só estas duas constantes.
// Passar até 20% do teto: sai do MEI no ano seguinte. Passar mais de 20%: sai desde janeiro.
// O app não decide nada: avisa e manda conferir com o contador ou no Portal do Empreendedor.
export const MEI_YEAR_LIMIT = 81000
export const MEI_MONTH_LIMIT = 6750

export const ACTIVITIES = [
    { id: 'comercio', label: 'Comércio ou indústria (vendo produtos)' },
    { id: 'servico', label: 'Serviço (faço um trabalho)' },
    { id: 'ambos', label: 'Os dois' }
]

// Teto do ano: proporcional se o MEI abriu naquele ano (settings.meiOpened, 'AAAA-MM').
// Sem a data, vale o teto cheio: melhor não dar alarme falso.
export function meiLimit(year, startMonth) {
    if (/^\d{4}-\d{2}$/.test(startMonth || '') && Number(startMonth.slice(0, 4)) === Number(year)) {
        const months = 12 - Number(startMonth.slice(5, 7)) + 1
        return { value: months * MEI_MONTH_LIMIT, proportional: true, months }
    }
    return { value: MEI_YEAR_LIMIT, proportional: false, months: 12 }
}

// level: 'ok' (< 80%), 'perto' (80% a 100%), 'passou' (até 20% acima), 'passou-muito' (mais de 20%)
export function meiStatus(revenue, limit) {
    const pct = limit > 0 ? (revenue / limit) * 100 : 0
    const level = pct > 120 ? 'passou-muito' : pct > 100 ? 'passou' : pct >= 80 ? 'perto' : 'ok'
    return { pct, level, left: Math.max(0, limit - revenue) }
}

// Faturamento por tipo, para a declaração anual (DASN-SIMEI pede comércio e serviço separados).
// Com um tipo só, tudo vai para ele; com "os dois", conta o tipo marcado em cada venda.
export function revenueByKind(periods, year, activity) {
    const result = { comercio: 0, servico: 0, semTipo: 0 }
    ;(periods || []).forEach((period) => {
        ;(period.incomes || []).forEach((income) => {
            if (!String(income.date || '').startsWith(`${year}-`)) return
            const value = Number(income.value) || 0
            const kind = activity === 'comercio' || activity === 'servico' ? activity : income.kind
            if (kind === 'comercio' || kind === 'servico') result[kind] += value
            else result.semTipo += value
        })
    })
    return result
}
