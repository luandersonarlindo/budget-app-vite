import { useState } from 'react'
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react'
import { Button } from '../ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../ui/dropdown-menu'

// Menu "⋯" de uma linha (modelo MenuAcoes do Formandos): a linha mostra no máximo uma ação,
// e o resto fica aqui. Assim cada linha tem uma parada de foco, e não quatro botões.
//   name: o item da linha, para o leitor de tela ("Ações de mercado")
//   label: texto ao lado do "⋯" (padrão "Opções"): o ícone sozinho não era reconhecido (RF-05)
//   items: [{ label, icon, onSelect }] | [{ label, icon, options: [{ label, onSelect }] }] (lista que troca o conteúdo
//   do próprio menu, com "Voltar": um submenu ao lado estourava a tela no celular, ainda mais com a letra grande)
//   destructive: { label, icon, onSelect } — vai por último, depois de uma linha separadora
export default function RowActions({ name, label = 'Opções', items = [], destructive }) {
    const [openList, setOpenList] = useState(null)
    const list = items.find((item) => item.options && item.label === openList)

    return (
        <DropdownMenu onOpenChange={(open) => { if (!open) setOpenList(null) }}>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" aria-label={`${label}: ações de ${name}`}>
                    <Ellipsis className="size-4" aria-hidden />
                    {label}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
                {list ? (
                    <>
                        <DropdownMenuItem onSelect={(event) => { event.preventDefault(); setOpenList(null) }}>
                            <ChevronLeft className="size-4" aria-hidden />
                            Voltar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">{list.label}</p>
                        {list.options.map((option) => (
                            <DropdownMenuItem key={option.label} onSelect={option.onSelect}>{option.label}</DropdownMenuItem>
                        ))}
                    </>
                ) : (
                    <>
                        {items.map(({ label: itemLabel, icon: Icon, onSelect, options }) => (
                            <DropdownMenuItem
                                key={itemLabel}
                                disabled={options ? options.length === 0 : false}
                                onSelect={options ? (event) => { event.preventDefault(); setOpenList(itemLabel) } : onSelect}
                            >
                                {Icon ? <Icon className="size-4" aria-hidden /> : null}
                                {itemLabel}
                                {options ? <ChevronRight className="ml-auto size-4" aria-hidden /> : null}
                            </DropdownMenuItem>
                        ))}
                        {destructive ? (
                            <>
                                {items.length > 0 ? <DropdownMenuSeparator /> : null}
                                <DropdownMenuItem variant="destructive" onSelect={destructive.onSelect}>
                                    {destructive.icon ? <destructive.icon className="size-4" aria-hidden /> : null}
                                    {destructive.label}
                                </DropdownMenuItem>
                            </>
                        ) : null}
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
