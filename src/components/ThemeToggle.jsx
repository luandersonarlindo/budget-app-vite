import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from './ui/button'

// Um botão só, com o nome escrito: "Tela escura" / "Tela clara" (RNF-06).
// Na primeira visita segue o celular; depois do primeiro toque, vale a escolha da pessoa.
function readInitialTheme() {
    try {
        const saved = localStorage.getItem('theme')
        if (saved === 'dark' || saved === 'light') return saved
    } catch {
        // sem armazenamento
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ThemeToggle() {
    const [theme, setTheme] = useState(readInitialTheme)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    const dark = theme === 'dark'

    return (
        <Button
            variant="outline"
            size="sm"
            aria-pressed={dark}
            onClick={() => {
                const next = dark ? 'light' : 'dark'
                setTheme(next)
                try {
                    localStorage.setItem('theme', next)
                } catch {
                    // sem armazenamento: vale só nesta visita
                }
            }}
        >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? 'Tela clara' : 'Tela escura'}
        </Button>
    )
}

export default ThemeToggle
