import { describe, expect, it } from 'vitest'
import { currentPath, legacyRedirect, resolveScreen } from './route'

describe('endereços do site', () => {
    it('normaliza o caminho', () => {
        expect(currentPath({ pathname: '/' })).toBe('/')
        expect(currentPath({ pathname: '/entrar/' })).toBe('/entrar')
        expect(currentPath({ pathname: '//dashboard' })).toBe('/dashboard')
    })

    it('a vitrine é sempre a primeira página, e o app fica em /dashboard', () => {
        expect(resolveScreen('/')).toBe('showcase')
        expect(resolveScreen('/entrar')).toBe('login')
        expect(resolveScreen('/privacidade')).toBe('privacy')
        expect(resolveScreen('/termos')).toBe('terms')
        expect(resolveScreen('/quem-responde')).toBe('trust')
        expect(resolveScreen('/dashboard')).toBe('app')
        expect(resolveScreen('/qualquer')).toBe('app')
    })

    it('endereços antigos e links de e-mail antigos', () => {
        expect(legacyRedirect('/app')).toBe('/dashboard')
        expect(legacyRedirect('/conheca')).toBe('/')
        expect(legacyRedirect('/', { hasAuthLink: true })).toBe('/dashboard')
        expect(legacyRedirect('/')).toBeNull()
        expect(legacyRedirect('/dashboard')).toBeNull()
    })

    it('o site antigo (GitHub Pages) abre sempre o app', () => {
        expect(resolveScreen('/', { oldSite: true })).toBe('app')
        expect(resolveScreen('/entrar', { oldSite: true })).toBe('app')
    })
})
