import { useState } from 'react'
import { toast } from 'sonner'
import { Pencil } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { authClient } from '../../utils/authClient'

// Corrigir o nome (LGPD, art. 18, III). O e-mail é corrigido pelo canal do DPO: trocar exige confirmar o novo.
function NameEditor({ name, onSaved }) {
    const [editing, setEditing] = useState(false)
    const [value, setValue] = useState(name)
    const [message, setMessage] = useState(null)

    if (!editing) {
        return (
            <Button variant="outline" size="sm" onClick={() => { setValue(name); setMessage(null); setEditing(true) }}>
                <Pencil className="h-4 w-4" />Corrigir meu nome
            </Button>
        )
    }

    return (
        <form className="space-y-2" onSubmit={async (event) => {
            event.preventDefault()
            const next = value.trim()
            if (next.length < 1 || next.length > 80) {
                setMessage('Escreva um nome de 1 a 80 letras.')
                return
            }
            const { error } = await authClient.updateUser({ name: next })
            if (error) {
                setMessage('Não deu para salvar agora. Tente de novo.')
                return
            }
            setEditing(false)
            toast.success('Nome corrigido.')
            onSaved?.()
        }}>
            <Label htmlFor="account-name">Seu nome</Label>
            <Input id="account-name" autoComplete="name" maxLength={80} value={value} onChange={(event) => setValue(event.target.value)} />
            {message && <p role="alert" className="text-sm font-medium text-destructive">{message}</p>}
            <div className="flex gap-2">
                <Button type="submit" size="sm">Salvar</Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)}>Cancelar</Button>
            </div>
        </form>
    )
}

export default NameEditor
