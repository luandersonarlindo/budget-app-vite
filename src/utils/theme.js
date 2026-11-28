// Tema salvo; na primeira visita segue o celular.
export function readInitialTheme() {
    try {
        const saved = localStorage.getItem('theme')
        if (saved === 'dark' || saved === 'light') return saved
    } catch {
        // sem armazenamento
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
