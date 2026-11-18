import { useEffect, useState } from 'react'
import { Button } from './ui/button'

import { applyFontSize, getSavedFontSize } from '../utils/fontSize'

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

    const big = size === 'grande'

    return (
        <Button
            variant="outline"
            size="sm"
            aria-pressed={big}
            title={big ? 'Voltar a letra ao normal' : 'Aumentar a letra'}
            onClick={() => setSize(big ? 'normal' : 'grande')}
        >
            <span className="text-xs">A</span>
            <span className="text-base font-semibold">A</span>
            <span className="sr-only sm:not-sr-only">{big ? 'Letra normal' : 'Letra grande'}</span>
        </Button>
    )
}

export default FontSizeToggle
