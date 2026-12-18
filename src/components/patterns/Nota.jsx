import { cn } from '@/lib/utils'
import { formatCurrency } from '../../utils/formatters'
import { cashBreakdown } from '../../utils/cash'

const reais = (value) => formatCurrency(value).replace(/\u00a0/g, ' ')

// A nota (mundo "A cédula", docs/DESIGN.md): o número principal de uma tela, como a face de uma nota.
// Um por tela, no máximo: a sobra do mês, o lucro do mês.
//   label: o que o número responde ("Sobra depois de pagar tudo")
//   value: o valor; negativo aparece sem sinal, com o label de "passou" que a tela mandar
//   children: uma ou duas linhas de apoio ("Dá R$ 15,88 por dia")
//   cash: mostra o valor em notas e moedas (só para valor positivo)
//   tone: 'falta' pinta a nota de vermelho-escuro (passou do que entrou, prejuízo)
export default function Nota({ label, value, cash = false, tone, children, className }) {
    const breakdown = cash ? cashBreakdown(value) : null
    const digits = reais(Math.abs(value)).replace(/^-?R\$\s?/, '')
    // Valor comprido encolhe até caber: a nota nunca corta o número (rodada 3 da série 3, 5 especialistas).
    const size = digits.length > 10 ? 'text-[min(2.25rem,8.5vw)]' : digits.length > 8 ? 'text-[min(2.75rem,10.5vw)]' : 'text-[min(3.5rem,14vw)]'
    return (
        <section className={cn('nota rounded-lg px-4 pt-3 pb-4 md:px-5 md:pt-4 md:pb-5', className)} data-tom={tone} aria-label={label}>
            <p className="font-semibold text-nota-suave">{label}</p>
            <p className={cn('numeral mt-1 md:mt-2', size)}>
                <span className="mr-1.5 align-[0.9em] text-[0.4em] font-bold">R$</span>
                {digits}
            </p>
            {children ? <div className="mt-2 space-y-1 font-medium">{children}</div> : null}
            {breakdown && (
                <div className="mt-3 md:mt-4">
                    <p className="sr-only">Em dinheiro:</p>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Em notas e moedas">
                        {breakdown.notes.map((note) => (
                            <li key={note.value} className="rounded-sm bg-cedula px-2 py-1 text-sm font-bold text-cedula-foreground tabular-nums">
                                <span aria-hidden="true">{note.count} × R$ {note.value}</span>
                                <span className="sr-only">{note.count} {note.count === 1 ? 'nota' : 'notas'} de {note.value} reais</span>
                            </li>
                        ))}
                        {breakdown.coins > 0 && (
                            <li className="rounded-2xl bg-moeda px-2.5 py-1 text-sm font-bold text-moeda-foreground tabular-nums">
                                {reais(breakdown.coins)} em moedas
                            </li>
                        )}
                    </ul>
                </div>
            )}
        </section>
    )
}
