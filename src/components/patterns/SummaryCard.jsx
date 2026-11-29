import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { cn } from '@/lib/utils'

// Cartão de número (modelo CartaoResumo do Formandos): ícone num quadrado, rótulo, valor grande
// com números alinhados (tabular-nums) e uma frase. `tone` pinta só o valor: success, warning,
// destructive ou nada (cor do texto).
const TONES = { success: 'text-success', warning: 'text-warning', destructive: 'text-destructive' }

export default function SummaryCard({ icon: Icon, label, value, text, tone, className }) {
    return (
        <Card className={cn('h-full gap-0 py-4', className)}>
            <CardHeader className="px-4">
                {Icon ? (
                    <span className="flex size-9 items-center justify-center rounded-lg border bg-muted/50 text-muted-foreground">
                        <Icon className="size-5" aria-hidden />
                    </span>
                ) : null}
                <CardDescription className={Icon ? 'mt-2' : undefined}>{label}</CardDescription>
                <CardTitle className={cn('text-2xl font-semibold tabular-nums md:text-3xl', TONES[tone])}>{value}</CardTitle>
                {text ? <p className="text-sm text-muted-foreground">{text}</p> : null}
            </CardHeader>
        </Card>
    )
}
