import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/dialog'
import { cn } from '@/lib/utils'

// Abre um formulário que já existe (feito como Card, com Salvar e Cancelar) num diálogo, por cima
// da tela de onde veio (modelo FormDialog do Formandos): a lista não some e o foco volta para ela.
// O Card de dentro perde a borda e a sombra; o título visível continua o do Card, e este `title`
// vai para o leitor de tela. Esc e o X fazem o mesmo que "Cancelar".
export default function ScreenDialog({ open, title, description = 'Para sair sem mudar nada, toque em Cancelar.', onClose, wide = false, children }) {
    return (
        <Dialog open={open} onOpenChange={(next) => { if (!next) onClose?.() }}>
            <DialogContent
                className={cn(
                    'p-0 sm:max-w-lg [&_[data-slot=card]]:border-0 [&_[data-slot=card]]:bg-transparent [&_[data-slot=card]]:shadow-none',
                    wide && 'sm:max-w-3xl'
                )}
            >
                <DialogTitle className="sr-only">{title}</DialogTitle>
                <DialogDescription className="sr-only">{description}</DialogDescription>
                <div className="[&_[data-slot=card]]:py-5">{children}</div>
            </DialogContent>
        </Dialog>
    )
}
