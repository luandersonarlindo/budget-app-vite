// Oferecer o que protege, uma vez cada, sem ligar sozinho (RF-54, decisão D9) e avisar
// num celular novo que a conta tem uma cópia (RF-55). Simulações da série 2: o PIN, a cópia
// e os lembretes existiam, mas vinham desligados e escondidos, e quem mais precisa não achava.
//
// Regras:
// - ordem: PIN (primeiro uso) → cópia automática (depois do primeiro lançamento) → lembrete (no dia seguinte);
// - no máximo uma oferta nova por dia; a que está na tela continua até a pessoa responder;
// - "Agora não" não pergunta de novo (provisório até a decisão D9); tudo continua em "Sobre" e "Minha conta";
// - o que já está ligado não é oferecido.
// O aviso de celular novo (RF-55) vem antes de tudo; "Agora não" esconde só até o dia seguinte.

const KEY = 'protectionOffers'
export const OFFER_ORDER = ['pin', 'vault', 'reminder']

export function readOffers() {
    try {
        const value = JSON.parse(localStorage.getItem(KEY) || 'null')
        return value && typeof value === 'object' ? { answers: {}, ...value } : { answers: {} }
    } catch {
        return { answers: {} }
    }
}

function writeOffers(state) {
    try {
        localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
        // sem armazenamento: a oferta aparece de novo na próxima vez
    }
    return state
}

// Guarda o dia do primeiro lançamento (para o lembrete esperar o dia seguinte).
export function noteData(state, hasData, today) {
    if (!hasData || state.firstDataDay) return state
    return writeOffers({ ...state, firstDataDay: today })
}

// 'yes' (aceitou) ou 'later' (Agora não). Marca o dia: a próxima oferta só amanhã.
export function answerOffer(state, kind, answer, today) {
    return writeOffers({ ...state, answers: { ...state.answers, [kind]: answer }, answeredDay: today })
}

export function snoozeUnlock(state, today) {
    return writeOffers({ ...state, unlockSnoozedDay: today })
}

// Devolve 'unlock' | 'pin' | 'vault' | 'reminder' | null.
// env: { today, pinSupported, pinOn, hasData, vault: 'needs-setup' | 'needs-unlock' | 'active' | ... | null }
export function nextOffer(state, env) {
    const { today, pinSupported = false, pinOn = false, hasData = false, vault = null } = env
    if (vault === 'needs-unlock' && state.unlockSnoozedDay !== today) return 'unlock'
    if (state.answeredDay === today) return null
    const answers = state.answers || {}
    const open = {
        // O PIN espera o primeiro lançamento: abrir o app com "alguém mais usa este celular?" assustava (crítica de 2026-12-05).
        pin: hasData && pinSupported && !pinOn,
        vault: hasData && vault === 'needs-setup',
        reminder: hasData && Boolean(state.firstDataDay) && state.firstDataDay < today
    }
    return OFFER_ORDER.find((kind) => open[kind] && !answers[kind]) || null
}
