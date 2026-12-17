import { CircleAlert } from 'lucide-react'

// Mensagem de erro ao lado do campo (RF-02): "Salvar" nunca falha calado.
function FieldError({ id, message }) {
    if (!message) return null
    return (
        <p id={id} role="alert" className="mt-1 flex items-start gap-1.5 text-sm font-medium text-destructive">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{message}</span>
        </p>
    )
}

export default FieldError
