// Interpreta um lançamento falado ou digitado numa linha só: "mercado 52,30", "gás 115 reais".
// O último número vira o valor; o resto vira a descrição. Simulação 2026-11-17, recomendação #10.
export function parseQuickEntry(text) {
    const clean = String(text || '').trim()
    const matches = [...clean.matchAll(/(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)/g)]
    if (matches.length === 0) return { description: clean, value: null }

    const last = matches[matches.length - 1]
    let number = last[0]
    number = number.includes(',') ? number.replace(/\./g, '').replace(',', '.') : number.replace(/\.(?=\d{3}\b)/g, '')
    const value = Number(number)

    const description = (clean.slice(0, last.index) + clean.slice(last.index + last[0].length))
        .replace(/\b(reais|real|r\$)\b/gi, '')
        .replace(/r\$/gi, '')
        .replace(/\s+/g, ' ')
        .trim()

    return { description, value: Number.isNaN(value) ? null : value }
}

export function getSpeechRecognition() {
    return typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null
}
