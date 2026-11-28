import { describe, expect, it } from 'vitest'
import { authErrorMessage, readAuthLink } from './authClient'

describe('mensagens do login em português', () => {
    it('traduz os códigos do Better Auth', () => {
        expect(authErrorMessage({ code: 'EMAIL_NOT_VERIFIED' })).toMatch(/confirmar o e-mail/)
        expect(authErrorMessage({ code: 'INVALID_EMAIL_OR_PASSWORD' })).toMatch(/não conferem/)
        expect(authErrorMessage({ status: 429 })).toMatch(/Muitas tentativas/)
    })

    it('traduz o erro do aceite (código nosso) e cai numa mensagem genérica no resto', () => {
        expect(authErrorMessage({ code: 'TERMS_REQUIRED' })).toMatch(/^Para criar a conta/)
        expect(authErrorMessage({ message: 'Something broke' })).toMatch(/Não deu certo agora/)
        expect(authErrorMessage({ status: 403, code: 'INVALID_ORIGIN' })).toMatch(/\(código: 403 INVALID_ORIGIN\)$/)
        expect(authErrorMessage(null)).toBeNull()
    })
})

describe('volta dos links do e-mail', () => {
    it('confirmação e nova senha', () => {
        expect(readAuthLink('?conta=confirmada')).toEqual({ verified: true, resetToken: null, error: null })
        expect(readAuthLink('?tela=nova-senha&token=abc')).toEqual({ verified: false, resetToken: 'abc', error: null })
        expect(readAuthLink('?error=INVALID_TOKEN')).toEqual({ verified: false, resetToken: null, error: 'INVALID_TOKEN' })
        expect(readAuthLink('')).toBeNull()
        expect(readAuthLink('?tela=sobre')).toBeNull()
    })
})
