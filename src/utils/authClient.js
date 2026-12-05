// Cliente do login (Better Auth) no navegador: conversa com /api/auth no mesmo endereço do site.
// O app exige login (decisão de 2026-11-28; antes a conta era opcional, RNF-09).
import { createAuthClient } from 'better-auth/react'
import { emailOTPClient } from 'better-auth/client/plugins'

export const authClient = createAuthClient({
    baseURL: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
    basePath: '/api/auth',
    plugins: [emailOTPClient()]
})

// O Better Auth responde em inglês; a tela mostra o motivo em português pelo código do erro.
const MESSAGES = {
    INVALID_EMAIL_OR_PASSWORD: 'E-mail ou senha não conferem. Confira e tente de novo.',
    EMAIL_NOT_VERIFIED: 'Falta confirmar o e-mail. Abra o link que mandamos para você (veja também o spam).',
    USER_ALREADY_EXISTS: 'Já existe uma conta com este e-mail. Use "Entrar" ou "Esqueci a senha".',
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Já existe uma conta com este e-mail. Use "Entrar" ou "Esqueci a senha".',
    PASSWORD_TOO_SHORT: 'A senha precisa ter pelo menos 8 letras ou números.',
    PASSWORD_TOO_LONG: 'A senha está longa demais (até 128).',
    INVALID_EMAIL: 'Esse e-mail não parece certo. Confira se tem @ e o final (ex.: @gmail.com).',
    INVALID_TOKEN: 'O link não vale mais. Peça um novo.',
    TOKEN_EXPIRED: 'O link venceu (vale 1 hora). Peça um novo.',
    EMAIL_ALREADY_VERIFIED: 'Este e-mail já está confirmado. Pode entrar.',
    INVALID_OTP: 'O código não confere. Confira os 6 números do e-mail mais recente.',
    OTP_EXPIRED: 'O código venceu (vale 10 minutos). Peça outro.',
    TOO_MANY_ATTEMPTS: 'Foram muitas tentativas com este código. Peça um novo.',
    TERMS_REQUIRED: 'Para criar a conta, marque que tem 18 anos ou mais e aceita os Termos e a Privacidade.'
}

export function authErrorMessage(error) {
    if (!error) return null
    if (error.status === 429) return 'Muitas tentativas seguidas. Espere um minuto e tente de novo.'
    if (MESSAGES[error.code]) return MESSAGES[error.code]
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'Sem internet agora. Para entrar na conta, conecte-se e tente de novo.'
    // Mostra o código para quem for ajudar a resolver (sem dado nenhum da pessoa).
    const detail = [error.status, error.code].filter(Boolean).join(' ')
    return `Não deu certo agora. Tente de novo em instantes.${detail ? ` (código: ${detail})` : ''}`
}

// Volta dos links do e-mail: ?conta=confirmada ou ?tela=nova-senha&token=... (e ?error=... se o link venceu).
export function readAuthLink(search = typeof window !== 'undefined' ? window.location.search : '') {
    const params = new URLSearchParams(search)
    const conta = params.get('conta')
    const tela = params.get('tela')
    const token = params.get('token')
    const error = params.get('error')
    const reset = tela === 'nova-senha'
    if (!conta && !reset && !error) return null
    return { verified: conta === 'confirmada', resetToken: reset ? token : null, error }
}

export function clearAuthLink() {
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    ;['conta', 'tela', 'token', 'error'].forEach((key) => url.searchParams.delete(key))
    // ?tela=sobre (link da vitrine) também sai do endereço depois de abrir a tela.
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
}
