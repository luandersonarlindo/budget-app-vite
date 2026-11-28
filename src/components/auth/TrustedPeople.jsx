import { useCallback, useEffect, useState } from 'react'
import { HeartHandshake } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { createTrustedCode, listTrusted, removeTrusted } from '../../utils/sync'
import CodeBox from './CodeBox'

// Pessoa de confiança (RF-43): um filho, filha ou amigo guarda um código que ajuda a destravar a cópia
// num aparelho novo. Essa pessoa não vê os lançamentos: só tem o código.
function TrustedPeople({ userId }) {
    const [people, setPeople] = useState([])
    const [name, setName] = useState('')
    const [created, setCreated] = useState(null)
    const [message, setMessage] = useState(null)
    const [busy, setBusy] = useState(false)

    const load = useCallback(() => listTrusted().then(setPeople).catch(() => setPeople([])), [])
    useEffect(() => {
        load()
    }, [load])

    if (created) {
        return (
            <CodeBox code={created.code} title={`Código para ${created.name}`} doneLabel={`Entreguei o código para ${created.name}`} onDone={() => { setCreated(null); load() }}>
                <p className="text-sm text-muted-foreground">
                    Passe este código para {created.name} pessoalmente ou por uma mensagem só para essa pessoa. Se você perder seus
                    aparelhos e o código de recuperação, entre na sua conta num aparelho novo e use este código para trazer a cópia.
                    {' '}{created.name} não consegue ver seus lançamentos com ele, nem entrar na sua conta.
                </p>
            </CodeBox>
        )
    }

    return (
        <div className="space-y-3 rounded-lg border p-3">
            <p className="flex items-center gap-2 font-medium"><HeartHandshake className="h-4 w-4" />Pessoa de confiança</p>
            <p className="text-muted-foreground">Para não depender só do código de recuperação: alguém de confiança guarda um código que destrava a cópia.</p>
            {people.length > 0 && (
                <ul className="divide-y rounded-md border">
                    {people.map((person) => (
                        <li key={person.id} className="flex items-center justify-between gap-2 p-2">
                            <span>{person.label}</span>
                            <Button variant="ghost" size="sm" disabled={busy} onClick={async () => {
                                setBusy(true)
                                try {
                                    await removeTrusted(person.id)
                                    await load()
                                } catch (error) {
                                    setMessage(error.message)
                                } finally {
                                    setBusy(false)
                                }
                            }}>Remover</Button>
                        </li>
                    ))}
                </ul>
            )}
            {people.length < 3 && (
                <form className="flex flex-wrap items-end gap-2" onSubmit={async (event) => {
                    event.preventDefault()
                    if (!name.trim()) return
                    setBusy(true)
                    setMessage(null)
                    try {
                        setCreated({ name: name.trim(), code: await createTrustedCode(userId, name.trim()) })
                        setName('')
                    } catch (error) {
                        setMessage(error.message)
                    } finally {
                        setBusy(false)
                    }
                }}>
                    <div className="min-w-40 flex-1">
                        <Label className="mb-2" htmlFor="trusted-name">Nome da pessoa</Label>
                        <Input id="trusted-name" maxLength={80} value={name} placeholder="Ex.: minha filha Ana" onChange={(event) => setName(event.target.value)} />
                    </div>
                    <Button type="submit" variant="outline" disabled={busy || !name.trim()}>Criar código</Button>
                </form>
            )}
            {message && <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">{message}</p>}
        </div>
    )
}

export default TrustedPeople
