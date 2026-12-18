import { cn } from '@/lib/utils'

// Navegação do celular (crítica de 2026-12-18): os destinos ficam sempre à vista, na parte de baixo,
// ao alcance do polegar. Cada item tem ícone e palavra escrita, e a tela de agora fica marcada
// (aria-current + cor + peso da letra, nunca só a cor). Acima de 768 px vale a lista lateral.
//   items: [{ id, label, icon: Icone }]
export default function BottomNav({ items, active, onPick }) {
    return (
        <nav
            aria-label="Telas do app"
            className="fixed inset-x-0 bottom-0 z-30 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
        >
            <ul className="mx-auto flex max-w-xl items-stretch justify-around gap-1 px-1 pt-1">
                {items.map((item) => {
                    const { id, label } = item
                    const isActive = id === active
                    return (
                        <li key={id} className="min-w-0 flex-1">
                            <button
                                type="button"
                                aria-current={isActive ? 'page' : undefined}
                                onClick={() => onPick(id)}
                                className={cn(
                                    'flex min-h-14 w-full flex-col items-center justify-center gap-0.5 rounded-lg px-0 py-1.5 text-xs leading-tight outline-none',
                                    'focus-visible:ring-2 focus-visible:ring-ring',
                                    isActive
                                        ? 'bg-accent font-semibold text-accent-foreground'
                                        : 'font-medium text-muted-foreground'
                                )}
                            >
                                <item.icon className="size-5 shrink-0" aria-hidden="true" />
                                <span className="whitespace-nowrap">{label}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
