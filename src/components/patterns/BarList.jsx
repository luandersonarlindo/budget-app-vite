import { cn } from '@/lib/utils'
import { formatCurrency } from '../../utils/formatters'

// Barras horizontais simples, sem biblioteca (2026-12-05: "bateu o olho, a pessoa já entende").
// Cada linha tem o nome e o valor escritos, e a barra embaixo: o texto é a tabela, a barra é o desenho.
// Assim nada depende só da cor, e o leitor de tela lê a lista (as barras ficam aria-hidden).
//   rows: [{ key, label, value, tone? }] (tone na linha vale mais que o da lista; todas dividem a mesma escala)
//   tone: 'entrada' | 'saida' | 'serie' (uma cor por série) ou 'sinal' (verde se ≥ 0, vermelho se < 0)
//   Com valores negativos, a base vai para o ponto do zero e o negativo cresce para a esquerda.
//   Especificação: barra de 12px, ponta arredondada de 4px, quadrada na base (skill dataviz).
const FILL = { entrada: 'bg-viz-entrada', saida: 'bg-viz-saida', serie: 'bg-viz-serie-1' }

export default function BarList({ title, hint, rows, tone = 'serie', format = formatCurrency, className }) {
    const list = (rows || []).filter((row) => Number.isFinite(row.value))
    if (list.length === 0) return null
    const maxPos = Math.max(0, ...list.map((row) => row.value))
    const maxNeg = Math.max(0, ...list.map((row) => -row.value))
    const span = maxPos + maxNeg || 1
    const zero = (maxNeg / span) * 100

    return (
        <figure className={cn('space-y-3', className)}>
            {title ? (
                <figcaption>
                    <span className="font-medium">{title}</span>
                    {hint ? <span className="block text-sm text-muted-foreground">{hint}</span> : null}
                </figcaption>
            ) : null}
            <ul className="space-y-2.5">
                {list.map((row) => {
                    const negative = row.value < 0
                    const width = (Math.abs(row.value) / span) * 100
                    const rowTone = row.tone || tone
                    const fill = rowTone === 'sinal' ? (negative ? 'bg-viz-saida' : 'bg-viz-entrada') : FILL[rowTone]
                    return (
                        <li key={row.key ?? row.label}>
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                                <span className="min-w-0 [overflow-wrap:anywhere]">{row.label}</span>
                                <span className="font-medium tabular-nums">{format(row.value)}</span>
                            </div>
                            <div className="relative mt-1 h-3" aria-hidden="true">
                                {maxNeg > 0 && <span className="absolute inset-y-[-2px] w-px bg-border" style={{ left: `${zero}%` }} />}
                                {row.value !== 0 && (
                                    <span
                                        className={cn('absolute inset-y-0 min-w-[3px]', fill, negative ? 'rounded-l-[4px]' : 'rounded-r-[4px]')}
                                        style={negative ? { right: `${100 - zero}%`, width: `${width}%` } : { left: `${zero}%`, width: `${width}%` }}
                                    />
                                )}
                            </div>
                        </li>
                    )
                })}
            </ul>
        </figure>
    )
}
