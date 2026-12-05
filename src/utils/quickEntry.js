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

const NUMBER_WORDS = {
    um: 1, uma: 1, dois: 2, duas: 2, 'três': 3, tres: 3, quatro: 4, cinco: 5,
    seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, quinze: 15, vinte: 20
}

function wordsToDigits(text) {
    return text.replace(/\b(um|uma|dois|duas|três|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|quinze|vinte)\b(?=\s+[a-zà-ú])/gi,
        (word) => String(NUMBER_WORDS[word.toLowerCase()]))
}

function toNumber(raw) {
    const text = raw.includes(',') ? raw.replace(/\./g, '').replace(',', '.') : raw.replace(/\.(?=\d{3}\b)/g, '')
    return Number(text)
}

function capitalize(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : text
}

// Frase longa do Negócio (RF-12), falada ou digitada:
// "vendi 3 marmitas de 18 pra Joana fiado" -> venda de R$ 54,00, "3 marmitas", fiado, cliente Joana.
// "paguei 120 de gás" -> gasto. Sem verbo, kind fica null e vale a opção escolhida na tela.
export function parseBusinessPhrase(text) {
    let clean = wordsToDigits(String(text || '').trim())
    let kind = null
    // RF-59: "retirei 200 pra casa" / "tirei 150 pra mim" -> retirada, que não é gasto do negócio.
    const withdrawal = clean.match(/\b(retirei|tirei|retirada)\b/i)
    if (withdrawal) {
        const value = parseQuickEntry(clean.replace(/\b(retirei|tirei|retirada|pra casa|para casa|pra mim|para mim|do caixa)\b/gi, ' ').replace(/^\s*(de|do)\s+/i, '')).value
        return { kind: 'retirada', description: 'Retirei para casa', value, fiado: false, customer: '' }
    }
    if (/\b(vendi|vendemos|vendeu|venda|recebi)\b/i.test(clean)) kind = 'venda'
    else if (/\b(gastei|paguei|comprei|gasto)\b/i.test(clean)) kind = 'gasto'
    clean = clean.replace(/\b(vendi|vendemos|vendeu|venda|recebi|gastei|paguei|comprei|gasto)\b/gi, ' ')

    const fiado = /\b(fiado|pendurad[oa]|pendurou|vai pagar depois|paga depois)\b/i.test(clean)
    clean = clean.replace(/\b(fiado|pendurad[oa]|pendurou|vai pagar depois|paga depois)\b/gi, ' ')

    let customer = ''
    const who = clean.match(/\b(?:pra|para|pro)\s+(?:a\s+|o\s+)?((?:dona|seu|sr\.?|sra\.?)\s+)?([A-Za-zÀ-ú]+)/i)
    if (who && (fiado || kind === 'venda')) {
        customer = capitalize(`${who[1] || ''}${who[2]}`.trim())
        clean = clean.replace(who[0], ' ')
    }

    // "3 marmitas de 18" / "2 bolos a 15,50" / "4 cortes por 30"
    const each = clean.match(/\b(\d+)\s+([A-Za-zÀ-ú][A-Za-zÀ-ú\s]*?)\s+(?:de|a|por)\s+(?:r\$\s*)?(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)\b/i)
    let description
    let value
    if (each) {
        const quantity = Number(each[1])
        value = Math.round(quantity * toNumber(each[3]) * 100) / 100
        description = `${quantity} ${each[2].trim()}`
        const rest = clean.replace(each[0], ' ').replace(/\b(reais|real|r\$)\b/gi, ' ').replace(/\s+/g, ' ').trim()
        if (rest && !/^(de|a|o|e|com)$/i.test(rest)) description = `${description} ${rest}`
    } else {
        const simple = parseQuickEntry(clean)
        description = simple.description.replace(/^(de|do|da|com|no|na)\s+/i, '').replace(/^1\s+/, '')
        value = simple.value
    }

    return { kind, description: capitalize(description.replace(/\s+/g, ' ').trim()), value, fiado, customer }
}
