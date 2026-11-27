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

export function weeklyReminderICS(appUrl, now = new Date()) {
    return calendar([event({
        uid: 'lembrete-semanal',
        start: nextSundayEvening(now),
        rrule: 'FREQ=WEEKLY;BYDAY=SU',
        summary: 'Anotar os gastos da semana',
        description: `Abra o Budget App e anote o que gastou na semana: ${appUrl}`
    })])
}

// Um lembrete por conta fixa, todo mês no dia do vencimento, às 9h, avisando 1 dia antes.
export function billsICS(budget, appUrl) {
    const events = []
    ;(budget?.categories || []).forEach((category) => {
        ;(category.expenses || []).forEach((expense) => {
            if (!expense.recurring || !/^\d{4}-\d{2}-\d{2}$/.test(expense.date || '')) return
            const [year, month, day] = expense.date.split('-').map(Number)
            events.push(event({
                uid: `conta-${expense.id}`,
                start: new Date(year, month - 1, day, 9, 0, 0),
                rrule: `FREQ=MONTHLY;BYMONTHDAY=${day}`,
                summary: `Vence hoje: ${expense.description}`,
                description: `Conta fixa anotada no Budget App: ${appUrl}`,
                alarm: '-P1D'
            }))
        })
    })
    return events.length > 0 ? calendar(events) : null
}

export function countFixedBillsWithDate(budget) {
    return (budget?.categories || []).reduce((total, category) => total
        + (category.expenses || []).filter((expense) => expense.recurring && /^\d{4}-\d{2}-\d{2}$/.test(expense.date || '')).length, 0)
}

// No celular abre o menu de compartilhar (a agenda aparece como opção); no computador, baixa o arquivo.
export async function shareCalendar(ics, fileName) {
    const file = new File([ics], fileName, { type: 'text/calendar' })
    if (navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file], title: 'Lembrete do Budget App' })
            return true
        } catch (error) {
            if (error?.name === 'AbortError') return false
        }
    }
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    return true
}
