import { describe, expect, it } from 'vitest'
import { decryptVault, encryptVault, fingerprint, generateDataKey, newDeviceCode, newRecoveryCode, normalizeCode, unwrapDataKey, wrapDataKey } from './vaultCrypto'

describe('cofre criptografado (etapa 5)', () => {
    it('códigos no formato certo, sem letras confusas', () => {
        const recovery = newRecoveryCode()
        expect(recovery).toMatch(/^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){7}$/)
        expect(newDeviceCode()).toMatch(/^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){2}$/)
        expect(new Set(Array.from({ length: 50 }, newRecoveryCode)).size).toBe(50)
    })

    it('entende o código digitado com espaços, minúsculas e O no lugar de 0', () => {
        expect(normalizeCode(' ab0c-defg  hi1l ')).toBe('AB0CDEFGH111')
        expect(normalizeCode('O0')).toBe('00')
    })

    it('embrulha e desembrulha a chave com o código; código errado é recusado', async () => {
        const key = await generateDataKey()
        const code = newRecoveryCode()
        const wrap = await wrapDataKey(key, code)
        const sealed = await encryptVault(key, { budgets: [{ name: 'Novembro', value: 1518.5 }] })
        expect(sealed.ciphertext).not.toContain('Novembro')
        const unwrapped = await unwrapDataKey(wrap, code.toLowerCase().replace(/-/g, ' '))
        expect(await decryptVault(unwrapped, sealed)).toEqual({ budgets: [{ name: 'Novembro', value: 1518.5 }] })
        await expect(unwrapDataKey(wrap, newRecoveryCode())).rejects.toThrow(/Código errado/)
    })

    it('a impressão digital muda quando os dados mudam', async () => {
        expect(await fingerprint({ a: 1 })).toBe(await fingerprint({ a: 1 }))
        expect(await fingerprint({ a: 1 })).not.toBe(await fingerprint({ a: 2 }))
    })
})
