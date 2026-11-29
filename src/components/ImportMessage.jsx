import { X } from 'lucide-react'
import { Button } from './ui/button'

// Resultado de uma importação (sucesso ou erro), no lugar do alert() do navegador.
function ImportMessage({ message, onClose }) {
    return (
        <div
            role="status"
            className={`mb-4 flex items-start justify-between gap-2 rounded-md border p-3 text-sm ${message.ok
                ? 'border-success/40 bg-success/10'
                : 'border-destructive/40 bg-destructive/10 text-destructive'}`}
        >
            <span>{message.text}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" aria-label="Fechar" onClick={onClose}>
                <X className="h-4 w-4" />
            </Button>
        </div>
    )
}

export default ImportMessage
