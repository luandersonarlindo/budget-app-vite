import { useEffect, useState } from 'react'
import { Button } from './ui/button'

import { applyFontSize, fontSizeLabel, getSavedFontSize, nextFontSize } from '../utils/fontSize'

// Cada toque aumenta a letra (Normal → Grande → Maior → Normal).
// O texto fica sempre visível, também no celular (RNF-03).
function FontSizeToggle() {
    const [size, setSize] = useState(getSavedFontSize)

    useEffect(() => {
        applyFontSize(size)
        try {
            localStorage.setItem('fontSize', size)
        } catch {
            // sem armazenamento: vale só nesta visita
        }
    }, [size])

    const next = nextFontSize(size)

    return (
        <Button
            variant="secondary"
            size="sm"
            className="border border-primary/30 shadow-card"
            aria-label={`Tamanho da letra: ${fontSizeLabel(size)}. Tocar muda para ${fontSizeLabel(next)}.`}
            onClick={() => setSize(next)}
        >
            <span aria-hidden="true" className="text-lg font-bold">A+</span>
            {/* Em tela estreita fica "A+ Maior", para o topo caber numa linha só com o Menu. */}
            <span aria-hidden="true"><span className="max-[420px]:hidden">Letra: </span>{fontSizeLabel(size)}</span>
        </Button>
    )
}

export default FontSizeToggle
