import { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { readHistory, syncSpaces } from '../../utils/spaces'
import { historyRows, proofFooter } from '../../utils/proof'
import ProofButtons from './ProofButtons'

const when = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

// Histórico do negócio dividido (RF-46): quem lançou, mudou e apagou. Igual para todos e ninguém apaga.
function HistoryPanel({ userId, space, sync = true }) {
    const [items, setItems] = useState(null)
    const [error, setError] = useState(null)

    async function load() {
        setError(null)
        try {
            if (sync) await syncSpaces(userId).catch(() => {})
            setItems(await readHistory(userId, space))
        } catch (e) {
            setError(e.message)
        }
    }

    useEffect(() => {
        let alive = true
        readHistory(userId, space).then((list) => { if (alive) setItems(list) }).catch((e) => { if (alive) setError(e.message) })
        return () => { alive = false }
    }, [userId, space])

    return (
        <div className="print-area space-y-3 pt-2">
            <h2 className="hidden text-lg font-semibold print:block">Histórico do negócio{space.ownerName ? ` de ${space.ownerName}` : ''}</h2>
            <p className="text-sm text-muted-foreground">
                Tudo o que foi lançado, mudado ou apagado no negócio, por quem. Todos que dividem veem a mesma lista, e ninguém
                consegue apagar, nem quem criou.
            </p>
            <div className="print-hide flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={load}>Atualizar</Button>
            </div>
            <ProofButtons rows={historyRows(items || [])} fileName="historico-do-negocio.csv" title="Histórico do negócio" disabled={!items?.length} />
            {error && <p className="text-sm text-destructive">{error}</p>}
            {items === null && !error && <p className="text-sm text-muted-foreground">Carregando…</p>}
            {items?.length === 0 && <p className="text-sm text-muted-foreground">Nada ainda.</p>}
            {items?.length > 0 && (
                <ul className="divide-y rounded-lg border bg-card text-sm">
                    {items.map((item) => (
                        <li key={item.id} className="p-3">
                            <p className="text-xs text-muted-foreground">{when(item.at)}</p>
                            <p className="break-words"><strong>{item.who}</strong> {item.text}</p>
                        </li>
                    ))}
                </ul>
            )}
            <p className="hidden text-xs print:block">{proofFooter()}</p>
        </div>
    )
}

export default HistoryPanel
