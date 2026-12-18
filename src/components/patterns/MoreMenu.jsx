import { ChevronDown } from 'lucide-react'
import { Button } from '../ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'

// O "Mais" das telas de anotar (crítica de 2026-12-18): um só botão secundário, igual na casa e no negócio,
// com o que não é o gesto do dia. Cada item tem ícone e palavra escrita.
//   items: [{ label, icon: Icone, onSelect }]; itens falsos são ignorados
export default function MoreMenu({ items, label = 'Mais' }) {
    const visible = items.filter(Boolean)
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    {label}
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                {visible.map((item) => (
                    <DropdownMenuItem key={item.label} className="min-h-11" onClick={item.onSelect}>
                        <item.icon className="h-4 w-4" aria-hidden="true" />
                        {item.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
