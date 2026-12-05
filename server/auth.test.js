import { describe, expect, it } from 'vitest'
import { googleEnabled, resolveBaseURL, resolveTrustedOrigins } from './auth.js'
import { buildEmail, smtpCredentials, smtpHints } from './mail.js'

describe('endereço e origens do login (modelo do Formandos)', () => {
    it('usa o BETTER_AUTH_URL em produção e o endereço da própria prévia nas prévias', () => {
        expect(resolveBaseURL({ BETTER_AUTH_URL: 'https://budget-app-vite-chi.vercel.app', VERCEL_ENV: 'production' })).toBe('https://budget-app-vite-chi.vercel.app')
        expect(resolveBaseURL({ BETTER_AUTH_URL: 'https://x.vercel.app', VERCEL_ENV: 'preview', VERCEL_BRANCH_URL: 'x-git-docker-local-luanderson.vercel.app' })).toBe('https://x-git-docker-local-luanderson.vercel.app')
        expect(resolveBaseURL({})).toBe('http://localhost:5173')
    })

    it('soma as origens confiáveis em vez de substituir', () => {
        const prod = resolveTrustedOrigins({ BETTER_AUTH_URL: 'https://budget-app-vite-chi.vercel.app/', VERCEL_ENV: 'production' })
        expect(prod).toEqual(['https://budget-app-vite-chi.vercel.app'])
        const dev = resolveTrustedOrigins({ BETTER_AUTH_URL: 'http://localhost:5173', LAN_ORIGIN: 'http://10.0.0.112:5173' })
        expect(dev).toEqual(expect.arrayContaining(['http://localhost:5173', 'https://*.vercel.app', 'http://10.0.0.112:5173']))
        const preview = resolveTrustedOrigins({ BETTER_AUTH_URL: 'https://budget-app-vite-chi.vercel.app', VERCEL_ENV: 'preview', VERCEL_BRANCH_URL: 'b.vercel.app' })
        expect(preview).toEqual(expect.arrayContaining(['https://b.vercel.app', 'https://budget-app-vite-chi.vercel.app', 'https://*.vercel.app']))
    })

    it('Google só com as credenciais, e na Vercel só em produção (prévia daria redirect_uri_mismatch)', () => {
        const keys = { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 's' }
        expect(googleEnabled({})).toBe(false)
        expect(googleEnabled(keys)).toBe(true)
        expect(googleEnabled({ ...keys, VERCEL: '1', VERCEL_ENV: 'preview' })).toBe(false)
        expect(googleEnabled({ ...keys, VERCEL: '1', VERCEL_ENV: 'production' })).toBe(true)
    })
})

describe('e-mails', () => {
    it('trazem o link, escapam o nome e terminam com o aviso antigolpe (RNF-12)', () => {
        const { text, html } = buildEmail({ name: 'Ana <b>', intro: 'Confirme.', action: 'Confirmar', url: 'https://x/verify?token=a&b=1' })
        expect(text).toContain('Confirmar: https://x/verify?token=a&b=1')
        expect(text.trim().endsWith('Se alguém pedir, é golpe.')).toBe(true)
        expect(html).toContain('Ana &lt;b&gt;')
        expect(html).toContain('href="https://x/verify?token=a&amp;b=1"')
        expect(html).not.toContain('<b>!')
    })

    it('o e-mail do código de entrar (RF-40) mostra os 6 números e não tem link', () => {
        const { text, html } = buildEmail({ intro: 'Digite este código.', code: '070094', outro: 'Não passe este código para ninguém.' })
        expect(text).toContain('Seu código: 070094')
        expect(text).not.toContain('http')
        expect(html).toContain('>070094</p>')
        expect(html).not.toContain('<a ')
    })
})

describe('credenciais do SMTP coladas no painel', () => {
    it('tira aspas e espaços, e os espaços da senha de app do Gmail', () => {
        const env = { SMTP_HOST: ' smtp.gmail.com ', SMTP_PORT: '"587"', SMTP_USER: ' ana@gmail.com', SMTP_PASS: '"abcd efgh ijkl mnop" ' }
        expect(smtpCredentials(env)).toEqual({ host: 'smtp.gmail.com', port: 587, user: 'ana@gmail.com', pass: 'abcdefghijklmnop' })
        expect(smtpHints(env)).toMatchObject({ usuario: 'an•••@gmail.com', tamanhoSenha: 16, senhaTinhaAspasOuEspacosNasPontas: true })
        expect(smtpHints({ SMTP_USER: 'ana' }).usuario).toMatch(/sem @/)
        expect(smtpCredentials({ SMTP_USER: '<ana@gmail.com>' }).user).toBe('ana@gmail.com')
    })
})
