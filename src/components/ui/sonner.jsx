import { useEffect, useState } from 'react'
import { Toaster as Sonner } from 'sonner'

// Toast de sucesso (modelo do Formandos): embaixo, no centro, anunciado ao leitor de tela
// (o Sonner usa aria-live) e sem tirar o foco. Erros ficam ao lado do campo, não aqui.
// Segue o tema pela classe "dark" do <html>, que o ThemeToggle troca.
function useHtmlTheme() {
    const read = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    const [theme, setTheme] = useState(read)
    useEffect(() => {
        const observer = new MutationObserver(() => setTheme(read()))
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
        return () => observer.disconnect()
    }, [])
    return theme
}

export function Toaster() {
    const theme = useHtmlTheme()
    return (
        <Sonner
            theme={theme}
            position="bottom-center"
            mobileOffset={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}
            duration={6000}
            closeButton
            closeButtonAriaLabel="Fechar o aviso"
            toastOptions={{ classNames: { toast: 'text-base', closeButton: 'size-6 after:absolute after:-inset-3 after:content-[""]', actionButton: '!min-h-11 !min-w-11 !px-4 !text-sm !font-semibold' } }}
            style={{
                '--normal-bg': 'var(--popover)',
                '--normal-text': 'var(--popover-foreground)',
                '--normal-border': 'var(--border)'
            }}
        />
    )
}
