// Mensagem de erro ao lado do campo (RF-02): "Salvar" nunca falha calado.
function FieldError({ id, message }) {
    if (!message) return null
    return (
        <p id={id} role="alert" className="mt-1 text-sm font-medium text-destructive">
            {message}
        </p>
    )
}

export default FieldError
