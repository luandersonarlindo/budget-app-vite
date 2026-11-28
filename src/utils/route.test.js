import { describe, expect, it } from 'vitest'
import { currentPath, resolveScreen } from './route'

describe('endereços do site', () => {
    it('normaliza o caminho', () => {
        expect(currentPath({ pathname: '/' })).toBe('/')
        expect(currentPath({ pathname: '/entrar/' })).toBe('/entrar')
        expect(currentPath({ pathname: '//app' })).toBe('/app')
    })

    it('vitrine só para quem chega pela primeira vez', () => {
        expect(resolveScreen('/')).toBe('showcase')
        expect(resolveScreen('/', { returning: true })).toBe('app')
        expect(resolveScreen('/', { hasAuthLink: true })).toBe('app')
        expect(resolveScreen('/conheca', { returning: true })).toBe('showcase')
    })

    it('entrar, app e endereços desconhecidos', () => {
        expect(resolveScreen('/entrar')).toBe('login')
        expect(resolveScreen('/app')).toBe('app')
        expect(resolveScreen('/qualquer')).toBe('app')
    })

    it('o site antigo (GitHub Pages) abre sempre o app', () => {
        expect(resolveScreen('/', { oldSite: true })).toBe('app')
        expect(resolveScreen('/entrar', { oldSite: true })).toBe('app')
    })
})
