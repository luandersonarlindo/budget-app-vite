import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { deliverFile, downloadFile } from './fileDelivery'

// Um "navegador" mínimo: link que registra o clique, URL.createObjectURL/revoke e navigator.share.
function fakeBrowser({ canShare = false, share } = {}) {
    const clicks = []
    const link = { click: vi.fn(() => clicks.push(link.download)), remove: vi.fn(), style: {} }
    vi.stubGlobal('document', { createElement: () => link, body: { appendChild: vi.fn() } })
    vi.stubGlobal('navigator', { canShare: canShare === null ? undefined : () => canShare, share })
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:teste')
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    return { clicks, revoke, link }
}

const file = new File(['{}'], 'copia.json', { type: 'application/json' })

describe('entregar arquivo (cópia, planilha, agenda)', () => {
    beforeEach(() => vi.useFakeTimers())
    afterEach(() => {
        vi.useRealTimers()
        vi.unstubAllGlobals()
        vi.restoreAllMocks()
    })

    it('baixa e só apaga o endereço do arquivo depois de um minuto (no celular o download começa depois)', () => {
        const { clicks, revoke } = fakeBrowser()
        downloadFile(file)
        expect(clicks).toEqual(['copia.json'])
        vi.advanceTimersByTime(59000)
        expect(revoke).not.toHaveBeenCalled()
        vi.advanceTimersByTime(1000)
        expect(revoke).toHaveBeenCalledWith('blob:teste')
    })

    it('compartilha quando o navegador aceita o arquivo', async () => {
        const share = vi.fn().mockResolvedValue()
        const { clicks } = fakeBrowser({ canShare: true, share })
        expect(await deliverFile(file, { title: 'Cópia' })).toBe('shared')
        expect(share).toHaveBeenCalledWith({ files: [file], title: 'Cópia' })
        expect(clicks).toEqual([])
    })

    it('a pessoa fechou o menu de compartilhar', async () => {
        const share = vi.fn().mockRejectedValue(Object.assign(new Error('x'), { name: 'AbortError' }))
        const { clicks } = fakeBrowser({ canShare: true, share })
        expect(await deliverFile(file)).toBe('cancelled')
        expect(clicks).toEqual([])
    })

    it('compartilhamento recusado (ex.: o toque expirou enquanto criptografava) cai no download', async () => {
        const share = vi.fn().mockRejectedValue(Object.assign(new Error('x'), { name: 'NotAllowedError' }))
        const { clicks } = fakeBrowser({ canShare: true, share })
        expect(await deliverFile(file)).toBe('downloaded')
        expect(clicks).toEqual(['copia.json'])
    })

    it('sem compartilhar (computador ou tipo não aceito) baixa direto', async () => {
        const { clicks } = fakeBrowser({ canShare: false })
        expect(await deliverFile(file)).toBe('downloaded')
        expect(clicks).toEqual(['copia.json'])
        fakeBrowser({ canShare: null })
        expect(await deliverFile(file)).toBe('downloaded')
    })
})
