// Letra grande para quem enxerga pouco (simulação 2026-11-17, recomendação #11).
// O Tailwind usa rem, então mudar o tamanho da fonte da página aumenta textos, botões e espaços juntos.
const SIZES = { normal: '100%', grande: '125%' }

export function applyFontSize(size) {
    document.documentElement.style.fontSize = SIZES[size] || SIZES.normal
}

export function getSavedFontSize() {
    try {
        return localStorage.getItem('fontSize') === 'grande' ? 'grande' : 'normal'
    } catch {
        return 'normal'
    }
}
