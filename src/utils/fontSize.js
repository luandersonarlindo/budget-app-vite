// Letra grande para quem enxerga pouco (simulação 2026-11-17, recomendação #11; ampliada na fase A,
// RNF-03: 25% era pouco para catarata e glaucoma). O Tailwind usa rem, então mudar o tamanho da
// fonte da página aumenta textos, botões e espaços juntos.
export const FONT_SIZES = [
    { id: 'normal', label: 'Normal', value: '100%' },
    { id: 'grande', label: 'Grande', value: '125%' },
    { id: 'maior', label: 'Maior', value: '150%' }
    // "Enorme" (175%) saiu em 2026-12-05, por decisão do responsável; quem tinha escolhido volta ao Normal.
]

function findSize(id) {
    return FONT_SIZES.find((size) => size.id === id) || FONT_SIZES[0]
}

export function applyFontSize(id) {
    document.documentElement.style.fontSize = findSize(id).value
    // Para o CSS empilhar o que não cabe com a letra Maior (src/index.css, .faixa-tres).
    document.documentElement.dataset.font = findSize(id).id
}

export function nextFontSize(id) {
    const index = FONT_SIZES.findIndex((size) => size.id === id)
    return FONT_SIZES[(index + 1) % FONT_SIZES.length].id
}

export function fontSizeLabel(id) {
    return findSize(id).label
}

export function getSavedFontSize() {
    try {
        return findSize(localStorage.getItem('fontSize')).id
    } catch {
        return 'normal'
    }
}
