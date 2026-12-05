import { AlertTriangle, Ban, Check, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { STATE_WORDS } from '../../utils/expenseState'

// A palavra de estado de um gasto, com ícone: a cor acompanha a palavra, nunca vem sozinha.
const LOOK = {
    paga: { icon: Check, className: 'text-success' },
    falta: { icon: Clock, className: 'text-warning' },
    vencida: { icon: AlertTriangle, className: 'text-destructive' },
    cancelada: { icon: Ban, className: 'text-muted-foreground' },
    recebida: { icon: Check, className: 'text-success' },
    receber: { icon: Clock, className: 'text-warning' }
}

export default function StateWord({ state, className }) {
    const { icon: Icon, className: tone } = LOOK[state] || LOOK.falta
    return (
        <span className={cn('inline-flex items-center gap-1 text-sm font-semibold', tone, className)}>
            <Icon className="size-4 shrink-0" aria-hidden />
            {STATE_WORDS[state]}
        </span>
    )
}
