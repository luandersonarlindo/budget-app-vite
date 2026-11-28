import { useState } from 'react'
import { LogOut, ShieldAlert, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { authClient } from '../../utils/authClient'
import { forgetSession } from '../../utils/sessionCache'
import { navigate } from '../../utils/route'
import { claimDevice, wipeLocalData } from '../../utils/sync'

// Celular compartilhado: os lançamentos deste aparelho são de outra conta.
// O app NÃO mostra esses lançamentos para quem entrou com outra conta (etapa 6).
function OtherAccountScreen({ user, onResolved }) {
    const [confirm, setConfirm] = useState('')
    const [busy, setBusy] = useState(false)

    return (
        <main className="flex min-h-svh items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ShieldAlert className="h-5 w-5" />Este aparelho tem lançamentos de outra conta</CardTitle>
                    <CardDescription>
                        Você entrou como {user.email}. Os lançamentos guardados aqui são de outra pessoa ou de outra conta sua,
                        e não aparecem para proteger quem é dono deles.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <Button className="w-full" variant="outline" disabled={busy} onClick={async () => {
                        setBusy(true)
                        await authClient.signOut().catch(() => {})
                        forgetSession()
                        navigate('/entrar', { replace: true })
                    }}>
                        <LogOut className="h-4 w-4" />Sair e entrar com a outra conta
                    </Button>
                    <div className="space-y-2 rounded-lg border p-3">
                        <p>
                            Ou apague os lançamentos deste aparelho e use o app com {user.email}. Se a outra conta tinha a cópia
                            automática ligada, os lançamentos dela continuam guardados lá. Sem a cópia, eles se perdem.
                        </p>
                        <Label htmlFor="wipe-confirm">Para apagar, digite APAGAR</Label>
                        <Input id="wipe-confirm" autoComplete="off" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
                        <Button variant="destructive" className="w-full" disabled={busy || confirm.trim() !== 'APAGAR'} onClick={async () => {
                            setBusy(true)
                            await wipeLocalData()
                            claimDevice(user.id)
                            onResolved()
                        }}>
                            <Trash2 className="h-4 w-4" />Apagar os lançamentos deste aparelho
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </main>
    )
}

export default OtherAccountScreen
