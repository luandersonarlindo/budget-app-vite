import { formatCurrency } from '../../utils/formatters'
import { monthShared } from '../../utils/sharing'

const day = (iso) => (/^\d{4}-\d{2}-\d{2}$/.test(iso || '') ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '')

// Gastos divididos da casa no mês (RF-45, RF-47): quem lançou aparece pequeno, sem placar e sem destacar o que foi apagado.
function HomeShared({ entries, month, userId, others }) {
    const { list, total } = monthShared(entries, month)
    return (
        <div className="space-y-3 pt-2">
            <div className="rounded-lg border bg-card p-4">
                <p className="text-sm text-muted-foreground">Dividido na casa neste mês</p>
                <p className="text-2xl font-semibold tabular-nums">{formatCurrency(total)}</p>
                <p className="text-sm text-muted-foreground">
                    O que {others || 'a outra pessoa'} marcou aparece aqui e não muda a sua sobra. O que você marcar como "Dividido" já está nas suas contas.
                </p>
            </div>
            {list.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                    Nada dividido neste mês ainda. Ao anotar ou editar um gasto, escolha "Dividido" em "Quem vê".
                </p>
            ) : (
                <ul className="divide-y rounded-lg border bg-card">
                    {list.map((entry) => (
                        <li key={entry.id} className="flex items-start justify-between gap-3 p-3 text-sm">
                            <div className="min-w-0">
                                <p className="break-words">{entry.description || entry.type}</p>
                                <p className="text-xs text-muted-foreground">
                                    {[day(entry.date), entry.type, entry.by === userId ? 'você' : entry.byName].filter(Boolean).join(' · ')}
                                </p>
                            </div>
                            <span className="shrink-0 tabular-nums">{formatCurrency(entry.value)}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default HomeShared
