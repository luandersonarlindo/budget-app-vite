import { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { readHistory, syncSpaces } from '../../utils/spaces'

const when = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

// Histórico do negócio dividido (RF-46): quem lançou, mudou e apagou. Igual para todos e ninguém apaga.
function HistoryPanel({ userId, space }) {
    const [items, setItems] = useState(null)
    const [error, setError] = useState(null)

    async function load() {
        setError(null)
        try {
            await syncSpaces(userId).catch(() => {})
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
        <div className="space-y-3 pt-2">
            <p className="text-sm text-muted-foreground">
                Tudo o que foi lançado, mudado ou apagado no negócio, por quem. Todos que dividem veem a mesma lista, e ninguém
                consegue apagar, nem quem criou.
            </p>
            <Button size="sm" variant="outline" onClick={load}>Atualizar</Button>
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
        </div>
    )
}

export default HistoryPanel
