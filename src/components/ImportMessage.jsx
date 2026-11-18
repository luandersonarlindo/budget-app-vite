import { X } from 'lucide-react'
import { Button } from './ui/button'

// Resultado de uma importação (sucesso ou erro), no lugar do alert() do navegador.
function ImportMessage({ message, onClose }) {
    return (
        <div
            role="status"
            className={`mb-4 flex items-start justify-between gap-2 rounded-md border p-3 text-sm ${message.ok
                ? 'border-emerald-500/50 bg-emerald-500/10'
                : 'border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-300'}`}
        >
            <span>{message.text}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" aria-label="Fechar" onClick={onClose}>
                <X className="h-4 w-4" />
            </Button>
        </div>
    )
}

export default ImportMessage
