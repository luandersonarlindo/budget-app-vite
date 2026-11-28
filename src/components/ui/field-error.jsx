// Mensagem de erro ao lado do campo (RF-02): "Salvar" nunca falha calado.
function FieldError({ id, message }) {
    if (!message) return null
    return (
        <p id={id} role="alert" className="mt-1 text-sm font-medium text-red-700 dark:text-red-400">
            {message}
        </p>
    )
}

export default FieldError
