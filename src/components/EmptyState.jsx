import { Button } from './ui/button'
import { cn } from '@/lib/utils'

// Lista sem itens (modelo EstadoVazio do Formandos): título, uma frase e no máximo uma ação,
// que é o próximo passo. A ilustração (Amico, do Storyset) é opcional e vai como elemento,
// para cada tela carregar só a sua; quando aparece, o crédito vai logo abaixo dela.
function EmptyState({ icon, illustration, title, description, actionLabel, onAction, className }) {
    const Icon = icon
    return (
        <div className={cn('flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-8 text-center sm:p-10', className)}>
            {illustration ? (
                <div className="mb-2 w-full max-w-56 [&_svg]:h-auto [&_svg]:w-full">
                    {illustration}
                    <p className="mt-1 text-xs text-muted-foreground">
                        Ilustração: <a className="underline" href="https://storyset.com/illustration/amico" target="_blank" rel="noreferrer">Storyset</a>
                    </p>
                </div>
            ) : Icon ? (
                <span className="mb-2 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <Icon className="size-6" aria-hidden />
                </span>
            ) : null}
            <h3 className="text-base font-semibold text-balance">{title}</h3>
            {description ? <p className="max-w-sm text-sm text-muted-foreground text-pretty">{description}</p> : null}
            {onAction && actionLabel ? (
                <Button className="mt-3" onClick={onAction}>{actionLabel}</Button>
            ) : null}
        </div>
    )
}

export default EmptyState
