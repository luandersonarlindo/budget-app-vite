import { deliverFile } from './fileDelivery'

// Lembrete sem servidor (RF-29): gera um arquivo de agenda (.ics) que o celular abre no app de agenda.
// Na simulação 7, 14 de 16 pararam antes do 1º mês porque "o site não avisa nada".

function pad(n) {
    return String(n).padStart(2, '0')
}

// Hora local "flutuante" (sem fuso): a agenda usa o fuso do próprio celular.
function localStamp(date) {
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`
}

function utcStamp(date) {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escapeText(text) {
    return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
}

function event({ uid, start, minutes = 15, rrule, summary, description, alarm = 'PT0M' }) {
    const end = new Date(start.getTime() + minutes * 60 * 1000)
    return [
        'BEGIN:VEVENT',
        `UID:${uid}@budget-app`,
        `DTSTAMP:${utcStamp(new Date())}`,
        `DTSTART:${localStamp(start)}`,
        `DTEND:${localStamp(end)}`,
        rrule && `RRULE:${rrule}`,
        `SUMMARY:${escapeText(summary)}`,
        `DESCRIPTION:${escapeText(description)}`,
        'BEGIN:VALARM',
        `TRIGGER:${alarm}`,
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeText(summary)}`,
        'END:VALARM',
        'END:VEVENT'
    ].filter(Boolean)
}

function calendar(events) {
    return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Budget App//Lembretes//PT-BR',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        ...events.flat(),
        'END:VCALENDAR'
    ].join('\r\n') + '\r\n'
}

// Próximo domingo às 19h (hoje, se hoje for domingo antes das 19h).
export function nextSundayEvening(now = new Date()) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 19, 0, 0)
    const days = (7 - date.getDay()) % 7
    date.setDate(date.getDate() + days)
    if (date <= now) date.setDate(date.getDate() + 7)
    return date
}

export function weeklyReminderICS(appUrl, now = new Date(), { detailed = false } = {}) {
    return calendar([event({
        uid: 'lembrete-semanal',
        start: nextSundayEvening(now),
        rrule: 'FREQ=WEEKLY;BYDAY=SU',
        summary: detailed ? 'Anotar os gastos da semana' : 'Lembrete do Budget App',
        description: detailed ? `Abra o Budget App e anote o que gastou na semana: ${appUrl}` : `Abra o Budget App: ${appUrl}`
    })])
}

// Lembrete diário de anotar, no horário escolhido (RF-54). Texto neutro por padrão (RF-53).
export function dailyReminderICS(appUrl, hour = 19, now = new Date(), { detailed = false } = {}) {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, 0, 0)
    if (start <= now) start.setDate(start.getDate() + 1)
    return calendar([event({
        uid: 'lembrete-diario',
        start,
        rrule: 'FREQ=DAILY',
        summary: detailed ? 'Anotar os gastos do dia' : 'Lembrete do Budget App',
        description: detailed ? `Como foi o dia? Anote em 10 segundos no Budget App: ${appUrl}` : `Abra o Budget App: ${appUrl}`
    })])
}

// Um lembrete por conta fixa, todo mês no dia do vencimento, às 9h, avisando 1 dia antes.
// Por padrão o texto é neutro (RF-53): a agenda aparece na tela bloqueada e pode ser vista por outra pessoa.
export function billsICS(budget, appUrl, { detailed = false } = {}) {
    const events = []
    ;(budget?.categories || []).forEach((category) => {
        ;(category.expenses || []).forEach((expense) => {
            if (!expense.recurring || !/^\d{4}-\d{2}-\d{2}$/.test(expense.date || '')) return
            const [year, month, day] = expense.date.split('-').map(Number)
            events.push(event({
                uid: `conta-${expense.id}`,
                start: new Date(year, month - 1, day, 9, 0, 0),
                rrule: `FREQ=MONTHLY;BYMONTHDAY=${day}`,
                summary: detailed ? `Vence hoje: ${expense.description}` : 'Lembrete do Budget App',
                description: detailed ? `Conta fixa anotada no Budget App: ${appUrl}` : `Abra o Budget App: ${appUrl}`,
                alarm: '-P1D'
            }))
        })
    })
    return events.length > 0 ? calendar(events) : null
}

// DAS do MEI (RF-64): todo dia 20, às 9h, avisando 1 dia antes. Texto neutro por padrão (RF-53).
export function dasICS(appUrl, now = new Date(), { detailed = false } = {}) {
    const start = new Date(now.getFullYear(), now.getMonth(), 20, 9, 0, 0)
    if (start <= now) start.setMonth(start.getMonth() + 1)
    return calendar([event({
        uid: 'das-mei',
        start,
        rrule: 'FREQ=MONTHLY;BYMONTHDAY=20',
        summary: detailed ? 'Vence hoje o DAS do MEI' : 'Lembrete do Budget App',
        description: detailed ? `Pague no Portal do Empreendedor e marque "Já paguei" no Budget App: ${appUrl}` : `Abra o Budget App: ${appUrl}`,
        alarm: '-P1D'
    })])
}

export function countFixedBillsWithDate(budget) {
    return (budget?.categories || []).reduce((total, category) => total
        + (category.expenses || []).filter((expense) => expense.recurring && /^\d{4}-\d{2}-\d{2}$/.test(expense.date || '')).length, 0)
}

// No celular abre o menu de compartilhar (a agenda aparece como opção); no computador, baixa o arquivo.
export async function shareCalendar(ics, fileName) {
    const file = new File([ics], fileName, { type: 'text/calendar' })
    return (await deliverFile(file, { title: 'Lembrete do Budget App' })) !== 'cancelled'
}
