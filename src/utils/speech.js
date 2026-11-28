// Ler em voz alta (RF-13), com a voz do próprio celular (speechSynthesis), sem internet.

export function canSpeak() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

// "R$ 52,30" vira "52 reais e 30 centavos": as vozes leem "R$" de jeitos diferentes.
export function moneyToSpeech(value) {
    const cents = Math.round(Math.abs(Number(value) || 0) * 100)
    const reais = Math.floor(cents / 100)
    const centavos = cents % 100
    const parts = []
    if (reais > 0 || centavos === 0) parts.push(`${reais.toLocaleString('pt-BR')} ${reais === 1 ? 'real' : 'reais'}`)
    if (centavos > 0) parts.push(`${centavos} ${centavos === 1 ? 'centavo' : 'centavos'}`)
    return `${Number(value) < 0 ? 'menos ' : ''}${parts.join(' e ')}`
}

// Troca os valores "R$ 1.234,56" de um texto pela forma falada.
export function textToSpeech(text) {
    return String(text || '')
        .replace(/✓/g, '')
        .replace(/-?R\$\s?-?[\d.]+(,\d{2})?/g, (match) => {
            const negative = match.includes('-')
            const number = Number(match.replace(/[^\d,]/g, '').replace(',', '.'))
            return moneyToSpeech(negative ? -number : number)
        })
        .replace(/\s*·\s*/g, '. ')
        .replace(/\s+/g, ' ')
        .trim()
}

export function speak(text) {
    if (!canSpeak()) return false
    window.speechSynthesis.cancel()
    const utterance = new window.SpeechSynthesisUtterance(textToSpeech(text))
    utterance.lang = 'pt-BR'
    utterance.rate = 0.95
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang?.toLowerCase().startsWith('pt-br'))
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
    return true
}
