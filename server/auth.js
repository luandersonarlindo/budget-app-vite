// Login (Better Auth), no modelo do Formandos: Google e e-mail com senha, com confirmação do e-mail.
// Usuários e sessões ficam no mesmo PostgreSQL (tabelas "user", session, account, verification, rateLimit).
import { betterAuth } from 'better-auth'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { emailOTP } from 'better-auth/plugins'
import { getPool } from './db.js'
import { emails } from './mail.js'

const isVercel = Boolean(process.env.VERCEL)
const isProduction = process.env.VERCEL_ENV === 'production'

function originOf(url) {
    try {
        return new URL(url).origin
    } catch {
        return null
    }
}

// Na prévia da Vercel o endereço muda a cada branch: os links dos e-mails usam o endereço da própria prévia.
export function resolveBaseURL(env = process.env) {
    if (env.VERCEL_ENV === 'preview' && env.VERCEL_BRANCH_URL) return `https://${env.VERCEL_BRANCH_URL}`
    if (env.VERCEL_ENV === 'preview' && env.VERCEL_URL) return `https://${env.VERCEL_URL}`
    return env.BETTER_AUTH_URL || 'http://localhost:5173'
}

// Origens confiáveis: sempre SOMADAS à do BETTER_AUTH_URL, nunca no lugar dela (senão: 403 Invalid origin).
export function resolveTrustedOrigins(env = process.env) {
    const origins = new Set([originOf(resolveBaseURL(env)), originOf(env.BETTER_AUTH_URL)])
    if (env.VERCEL_ENV !== 'production') {
        origins.add('https://*.vercel.app')
        origins.add('http://localhost:5173')
        if (env.LAN_ORIGIN) origins.add(originOf(env.LAN_ORIGIN))
    }
    return [...origins].filter(Boolean)
}

// Google só em produção (e no desenvolvimento local): nas prévias o endereço não está cadastrado no Google
// e daria "Error 400: redirect_uri_mismatch". Sem as credenciais, o botão some.
export function googleEnabled(env = process.env) {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return false
    return env.VERCEL ? env.VERCEL_ENV === 'production' : true
}

export function createAuth({ pool = getPool(), secret = process.env.BETTER_AUTH_SECRET } = {}) {
    return betterAuth({
        appName: 'Budget App',
        baseURL: resolveBaseURL(),
        basePath: '/api/auth',
        secret,
        database: pool,
        trustedOrigins: resolveTrustedOrigins(),
        emailAndPassword: {
            enabled: true,
            requireEmailVerification: true,
            minPasswordLength: 8,
            sendResetPassword: async ({ user, url }) => emails.resetPassword(user, url)
        },
        emailVerification: {
            sendOnSignUp: true,
            autoSignInAfterVerification: true,
            sendVerificationEmail: async ({ user, url }) => emails.verify(user, url),
            afterEmailVerification: async (user) => {
                await emails.welcome(user).catch((error) => console.error('[mail] boas-vindas:', error.message))
            }
        },
        // RF-40: entrar com um código de 6 números no e-mail, sem senha (para quem não lembra a senha
        // ou tem o e-mail criado por um parente). Só para contas que já existem: criar a conta continua
        // pedindo o aceite dos Termos. O código é guardado embaralhado, vale 10 minutos e aceita 5 tentativas.
        // Para e-mail sem conta, a resposta é a mesma e nada é enviado (não revela quem tem conta).
        plugins: [
            emailOTP({
                otpLength: 6,
                expiresIn: 600,
                allowedAttempts: 5,
                storeOTP: 'hashed',
                disableSignUp: true,
                sendVerificationOTP: async ({ email, otp, type }) => {
                    if (type === 'sign-in') await emails.signInCode(email, otp)
                }
            })
        ],
        socialProviders: googleEnabled()
            ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET, prompt: 'select_account' } }
            : {},
        user: {
            additionalFields: {
                // Aceite dos Termos e da Privacidade (LGPD): gravado pelo servidor, nunca enviado pelo aparelho.
                consentAt: { type: 'date', required: false, input: false }
            }
        },
        databaseHooks: {
            user: {
                create: {
                    before: async (user) => ({ data: { ...user, consentAt: new Date() } })
                }
            }
        },
        hooks: {
            // Cadastro por e-mail exige marcar o aceite. Pelo Google, o aceite vem da tela de entrada.
            before: createAuthMiddleware(async (ctx) => {
                if (ctx.path === '/sign-up/email' && ctx.body?.acceptTerms !== true) {
                    throw new APIError('BAD_REQUEST', { code: 'TERMS_REQUIRED', message: 'Para criar a conta, marque que tem 18 anos ou mais e aceita os Termos e a Privacidade.' })
                }
            })
        },
        rateLimit: {
            enabled: isVercel || process.env.NODE_ENV === 'production',
            storage: 'database',
            window: 60,
            max: 60,
            customRules: {
                '/sign-in/email': { window: 60, max: 5 },
                '/sign-up/email': { window: 60, max: 3 },
                '/request-password-reset': { window: 60, max: 3 },
                '/send-verification-email': { window: 60, max: 3 },
                '/email-otp/send-verification-otp': { window: 60, max: 3 },
                '/sign-in/email-otp': { window: 60, max: 5 }
            }
        },
        advanced: {
            useSecureCookies: isVercel,
            database: { generateId: () => crypto.randomUUID() }
        },
        telemetry: { enabled: false },
        // Erros internos do login vão para o log da Function (Vercel > Logs), sem dados da pessoa.
        onAPIError: {
            onError: (error) => {
                console.error('[auth]', error?.status || '', error?.body?.code || error?.code || '', error?.message || error)
            }
        },
        logger: { level: 'error' }
    })
}

let auth = null
export function getAuth() {
    if (!auth) auth = createAuth()
    return auth
}

export async function getUserIdFromRequest(request) {
    const session = await getAuth().api.getSession({ headers: request.headers })
    return session?.user?.id || null
}

export const authFlags = { isProduction }
