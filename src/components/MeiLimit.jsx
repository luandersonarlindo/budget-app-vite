import { Progress } from './ui/progress'
import { formatCurrency } from '../utils/formatters'
import { meiLimit, meiStatus } from '../utils/mei'

const TEXT = {
    ok: null,
    perto: 'Você está perto do teto do MEI. Converse com um contador antes de passar.',
    passou: 'Passou do teto em até 20%: pelas regras, o MEI vira microempresa no ano que vem. Procure um contador.',
    'passou-muito': 'Passou mais de 20% do teto: pelas regras, a mudança vale desde janeiro. Procure um contador logo.'
}

// RF-25: barra do teto do MEI. Aviso a partir de 80%.
function MeiLimit({ revenue, year, startMonth, compact = false }) {
    const limit = meiLimit(year, startMonth)
    const status = meiStatus(revenue, limit.value)
    if (compact && status.level === 'ok') return null
    const tone = status.level === 'ok' ? '' : status.level === 'perto' ? 'border-warning/40 bg-warning/10' : 'border-destructive/40 bg-destructive/5'
    return (
        <div role={compact ? 'status' : undefined} className={`space-y-2 rounded-md border p-3 text-sm ${tone}`} aria-label="Teto do MEI">
            <p className="font-medium">
                Teto do MEI em {year}: {formatCurrency(revenue)} de {formatCurrency(limit.value)} ({Math.round(status.pct)}%)
            </p>
            <Progress value={Math.min(100, status.pct)} aria-label={`${Math.round(status.pct)}% do teto do MEI`} />
            {TEXT[status.level] && <p>{TEXT[status.level]}</p>}
            {!compact && (
                <p className="text-xs text-muted-foreground">
                    {limit.proportional
                        ? `Teto proporcional: ${limit.months} meses de MEI em ${year} (R$ 6.750 por mês).`
                        : 'Teto de R$ 81.000 por ano. Conta tudo o que foi vendido, inclusive fiado.'}
                    {' '}Confira com seu contador: o app só soma o que você anotou.
                </p>
            )}
        </div>
    )
}

export default MeiLimit
