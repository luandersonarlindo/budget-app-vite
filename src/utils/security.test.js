import { describe, expect, it } from 'vitest'
import { decryptText, encryptText, isEncryptedBackup } from './backupCrypto'
import { buildBackup, parseBackup, restoreBackup } from './backup'
import { mergeSettings } from './businessSettings'
import { checkPin, clearHidden, hasPin, isUnlocked, lockNow, markHidden, quickExitEnabled, readFails, readRelockDelay, registerFail, removePin, setPin, setRelockDelay, shouldRelock, validPin } from './pin'
import { newId } from './id'

describe('cópia com senha (RF-35)', () => {
    const plain = JSON.stringify({ app: 'budget-app', data: { budgets: [{ name: 'Novembro', value: 1518.5 }] }, nome: 'Conceição' })

    it('criptografa, não deixa o conteúdo visível e abre com a senha certa', async () => {
        const box = await encryptText(plain, 'minha senha 123')
        expect(isEncryptedBackup(box)).toBe(true)
        expect(box).not.toContain('Novembro')
        expect(await decryptText(box, 'minha senha 123')).toBe(plain)
    })

    it('recusa a senha errada', async () => {
        const box = await encryptText(plain, 'minha senha 123')
        await expect(decryptText(box, 'Minha senha 123')).rejects.toThrow(/Senha errada/)
    })

    it('cada cópia usa sal e IV novos', async () => {
        const [a, b] = await Promise.all([encryptText(plain, 'x'), encryptText(plain, 'x')])
        expect(JSON.parse(a).salt).not.toBe(JSON.parse(b).salt)
        expect(JSON.parse(a).iv).not.toBe(JSON.parse(b).iv)
    })

    it('cópia comum não é tratada como cópia com senha', () => {
        expect(isEncryptedBackup(plain)).toBe(false)
        expect(isEncryptedBackup('não é json')).toBe(false)
    })
})

describe('cópia de tudo', () => {
    it('monta e valida a cópia com os três módulos', () => {
        localStorage.setItem('budgets', JSON.stringify([{ id: 'b' }]))
        const backup = parseBackup(JSON.stringify(buildBackup()))
        expect(Object.keys(backup.data)).toEqual(['budgets', 'categories', 'businessPeriods', 'businessSettings', 'goals'])
        expect(backup.data.budgets).toEqual([{ id: 'b' }])
    })

    it('cópia antiga, sem os ajustes do Negócio, continua valendo e não apaga os ajustes daqui', () => {
        localStorage.setItem('businessSettings', JSON.stringify({ dasStart: '2026-01', dasPaid: { '2026-01': '2026-02-18' } }))
        const old = parseBackup(JSON.stringify({ app: 'budget-app', version: 1, data: { budgets: [], categories: [], businessPeriods: [] } }))
        restoreBackup(old)
        expect(JSON.parse(localStorage.getItem('businessSettings')).dasStart).toBe('2026-01')
    })

    it('ao juntar duas cópias, os DAS pagos se somam e os ajustes daqui vencem', () => {
        const merged = mergeSettings({ cardFee: 3, dasPaid: { '2026-02': '2026-03-10' } }, { cardFee: 5, activity: 'servico', dasPaid: { '2026-01': '2026-02-18' } })
        expect(merged).toEqual({ cardFee: 3, activity: 'servico', dasPaid: { '2026-01': '2026-02-18', '2026-02': '2026-03-10' } })
    })

    it('recusa arquivo que não é cópia do app', () => {
        expect(() => parseBackup('{"app":"outro"}')).toThrow(/não é uma cópia completa/)
        expect(() => parseBackup('lixo')).toThrow(/não é uma cópia do Budget App/)
    })
})

describe('PIN (RF-36)', () => {
    it('aceita de 4 a 6 números', () => {
        expect(validPin('1234')).toBe(true)
        expect(validPin('123456')).toBe(true)
        expect(validPin('123')).toBe(false)
        expect(validPin('12a4')).toBe(false)
    })

    it('guarda só o hash, confere e trava de novo', async () => {
        expect(isUnlocked()).toBe(true)
        await setPin('4321')
        expect(localStorage.getItem('pinLock')).not.toContain('4321')
        expect(hasPin()).toBe(true)
        expect(quickExitEnabled()).toBe(true)
        expect(await checkPin('4321')).toBe(true)
        expect(await checkPin('1111')).toBe(false)
        lockNow()
        expect(isUnlocked()).toBe(false)
        removePin()
        expect(isUnlocked()).toBe(true)
    })

    it('tranca de novo depois de 1 minuto fora do app (RF-52)', async () => {
        markHidden(0)
        expect(shouldRelock(999999)).toBe(false)
        await setPin('4321')
        expect(readRelockDelay()).toBe(60000)
        markHidden(1000)
        expect(shouldRelock(60999)).toBe(false)
        expect(shouldRelock(61000)).toBe(true)
        markHidden(60000)
        expect(shouldRelock(61000)).toBe(true)
        clearHidden()
        expect(shouldRelock(999999)).toBe(false)
    })

    it('com "na hora", qualquer saída tranca; ao destravar, esquece a saída', async () => {
        await setPin('4321')
        setRelockDelay(0)
        markHidden(Date.now())
        expect(isUnlocked()).toBe(false)
        setRelockDelay(123)
        expect(readRelockDelay()).toBe(60000)
    })

    it('espera 30 segundos a partir do 5º erro', () => {
        for (let i = 0; i < 4; i += 1) expect(registerFail(1000).until).toBe(0)
        expect(registerFail(1000)).toEqual({ count: 5, until: 31000 })
        expect(readFails().count).toBe(5)
    })
})

describe('IDs', () => {
    it('gera UUID v4 mesmo sem crypto.randomUUID (página sem HTTPS)', () => {
        const original = crypto.randomUUID
        try {
            Object.defineProperty(crypto, 'randomUUID', { value: undefined, configurable: true })
            const ids = new Set(Array.from({ length: 200 }, newId))
            expect(ids.size).toBe(200)
            ids.forEach((id) => expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/))
        } finally {
            Object.defineProperty(crypto, 'randomUUID', { value: original, configurable: true })
        }
    })
})
