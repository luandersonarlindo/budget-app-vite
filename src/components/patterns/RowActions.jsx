import { Ellipsis } from 'lucide-react'
import { Button } from '../ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger
} from '../ui/dropdown-menu'

// Menu "⋯" de uma linha (modelo MenuAcoes do Formandos): a linha mostra no máximo uma ação,
// e o resto fica aqui. Assim cada linha tem uma parada de foco, e não quatro botões.
//   name: o item da linha, para o leitor de tela ("Ações de mercado")
//   label: texto ao lado do "⋯" (padrão "Opções"): o ícone sozinho não era reconhecido (RF-05)
//   items: [{ label, icon, onSelect }] | [{ label, icon, options: [{ label, onSelect }] }] (submenu)
//   destructive: { label, icon, onSelect } — vai por último, depois de uma linha separadora
export default function RowActions({ name, label = 'Opções', items = [], destructive }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" aria-label={`${label}: ações de ${name}`}>
                    <Ellipsis className="size-4" aria-hidden />
                    {label}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
                {items.map(({ label, icon: Icon, onSelect, options }) =>
                    options ? (
                        <DropdownMenuSub key={label}>
                            <DropdownMenuSubTrigger disabled={options.length === 0}>
                                {Icon ? <Icon className="size-4" aria-hidden /> : null}
                                {label}
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent>
                                {options.map((option) => (
                                    <DropdownMenuItem key={option.label} onSelect={option.onSelect}>{option.label}</DropdownMenuItem>
                                ))}
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>
                    ) : (
                        <DropdownMenuItem key={label} onSelect={onSelect}>
                            {Icon ? <Icon className="size-4" aria-hidden /> : null}
                            {label}
                        </DropdownMenuItem>
                    )
                )}
                {destructive ? (
                    <>
                        {items.length > 0 ? <DropdownMenuSeparator /> : null}
                        <DropdownMenuItem variant="destructive" onSelect={destructive.onSelect}>
                            {destructive.icon ? <destructive.icon className="size-4" aria-hidden /> : null}
                            {destructive.label}
                        </DropdownMenuItem>
                    </>
                ) : null}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
