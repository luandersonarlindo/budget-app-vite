import { useRef, useState } from 'react'
import { Mic } from 'lucide-react'
import { Button } from './ui/button'
import { getSpeechRecognition } from '../utils/quickEntry'

// Botão de microfone (RF-12). Some quando o navegador não reconhece fala.
// onText recebe o que foi ouvido; onError recebe uma mensagem para mostrar.
function MicButton({ onText, onError, label = 'Falar', showLabel = false }) {
    const [listening, setListening] = useState(false)
    const recognitionRef = useRef(null)
    const SpeechRecognition = getSpeechRecognition()
    if (!SpeechRecognition) return null

    function listen() {
        if (listening) {
            recognitionRef.current?.stop()
            return
        }
        const recognition = new SpeechRecognition()
        recognition.lang = 'pt-BR'
        recognition.interimResults = false
        recognition.onresult = (event) => onText(event.results[0][0].transcript)
        recognition.onerror = () => onError?.('Não consegui ouvir. Tente de novo ou digite.')
        recognition.onend = () => setListening(false)
        recognitionRef.current = recognition
        setListening(true)
        recognition.start()
    }

    return (
        <Button
            type="button"
            variant={listening ? 'destructive' : 'outline'}
            size={showLabel ? 'default' : 'icon'}
            title={listening ? 'Parar' : label}
            aria-label={listening ? 'Parar de ouvir' : label}
            onClick={listen}
        >
            <Mic className="h-4 w-4" />
            {showLabel && (listening ? 'Ouvindo… toque para parar' : label)}
        </Button>
    )
}

export default MicButton
