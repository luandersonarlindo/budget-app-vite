import { describe, expect, it } from 'vitest'
import { planSync } from './sync'

describe('cópia automática: o que fazer em cada caso', () => {
    it('ainda não há cópia na conta: envia', () => {
        expect(planSync({ localHash: 'a', syncedHash: null, localVersion: 0, remoteVersion: null })).toBe('push')
    })

    it('nada mudou em lugar nenhum: não faz nada', () => {
        expect(planSync({ localHash: 'a', syncedHash: 'a', localVersion: 3, remoteVersion: 3 })).toBe('nothing')
    })

    it('mudou só aqui: envia (os apagados daqui também vão)', () => {
        expect(planSync({ localHash: 'b', syncedHash: 'a', localVersion: 3, remoteVersion: 3 })).toBe('push')
    })

    it('mudou só no servidor: substitui os daqui (os apagados de lá também somem aqui)', () => {
        expect(planSync({ localHash: 'a', syncedHash: 'a', localVersion: 3, remoteVersion: 4 })).toBe('replace')
    })

    it('mudou nos dois: junta lançamento por lançamento', () => {
        expect(planSync({ localHash: 'b', syncedHash: 'a', localVersion: 3, remoteVersion: 4 })).toBe('merge')
    })

    it('aparelho novo destravado (nunca sincronizou) com dados próprios: junta', () => {
        expect(planSync({ localHash: 'x', syncedHash: null, localVersion: 0, remoteVersion: 5 })).toBe('merge')
    })
})

describe('mesma pessoa com outro ID', () => {
    it('reconhece o mesmo e-mail sem ligar para maiúsculas e espaços', async () => {
        const { sameEmail } = await import('./sync')
        expect(sameEmail(' Luan@Gmail.com ', 'luan@gmail.com')).toBe(true)
        expect(sameEmail('a@b.com', 'c@d.com')).toBe(false)
        expect(sameEmail(null, 'a@b.com')).toBe(false)
    })
})
