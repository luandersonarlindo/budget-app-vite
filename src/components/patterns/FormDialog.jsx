import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'

// Formulário num diálogo (modelo FormDialog do Formandos): a lista não se mexe, o foco volta para
// ela ao fechar e o rodapé tem "Cancelar" e o envio à direita. Enter envia; Esc e o X cancelam.
// Erros vão dentro do diálogo (em `children`, ao lado do campo); o sucesso vira toast em quem chama.
export default function FormDialog({
    open,
    title,
    description,
    submitLabel = 'Salvar',
    cancelLabel = 'Cancelar',
    onSubmit,
    onCancel,
    children,
    className
}) {
    return (
        <Dialog open={open} onOpenChange={(next) => { if (!next) onCancel?.() }}>
            <DialogContent className={className}>
                <form
                    className="grid gap-4"
                    onSubmit={(event) => {
                        event.preventDefault()
                        onSubmit?.()
                    }}
                >
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        {description ? <DialogDescription>{description}</DialogDescription> : <DialogDescription className="sr-only">{title}</DialogDescription>}
                    </DialogHeader>
                    {children}
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onCancel}>{cancelLabel}</Button>
                        <Button type="submit">{submitLabel}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
