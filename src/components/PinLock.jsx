import { useEffect, useState } from 'react'
import { Lock } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { checkPin, markUnlocked, readFails, registerFail } from '../utils/pin'

// Tela de PIN (RF-36). Esqueceu o PIN: só restaurando uma cópia em outro navegador, ou limpando os dados do site.
function PinLock({ onUnlock }) {
    const [pin, setPin] = useState('')
    const [error, setError] = useState(null)
    const [waitUntil, setWaitUntil] = useState(() => readFails().until)
    const [now, setNow] = useState(() => Date.now())

    useEffect(() => {
        if (waitUntil <= now) return undefined
        const timer = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(timer)
    }, [waitUntil, now])

    const waiting = waitUntil > now

    async function submit() {
        if (waiting) return
        if (await checkPin(pin)) {
            markUnlocked()
            onUnlock()
            return
        }
        const fails = registerFail()
        setWaitUntil(fails.until)
        setNow(Date.now())
        setPin('')
        setError(fails.until ? 'PIN errado de novo. Espere 30 segundos para tentar outra vez.' : 'PIN errado. Tente de novo.')
    }

    return (
        <div className="flex min-h-svh items-center justify-center p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lock className="h-5 w-5" />
                        Digite o PIN
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form
                        className="space-y-3"
                        onSubmit={(event) => {
                            event.preventDefault()
                            submit()
                        }}
                    >
                        <div>
                            <Label className="mb-2" htmlFor="pin-input">PIN do Budget App</Label>
                            <Input
                                id="pin-input"
                                className="h-12 text-center text-2xl tracking-[0.5em]"
                                type="password"
                                inputMode="numeric"
                                autoComplete="off"
                                autoFocus
                                maxLength={6}
                                value={pin}
                                aria-describedby="pin-error"
                                onChange={(event) => setPin(event.target.value.replace(/\D/g, ''))}
                            />
                        </div>
                        <p id="pin-error" role="alert" className="text-sm font-medium text-destructive">
                            {waiting ? `Espere ${Math.ceil((waitUntil - now) / 1000)} segundos.` : error}
                        </p>
                        <Button type="submit" size="lg" className="w-full" disabled={waiting || pin.length < 4}>Abrir</Button>
                        <p className="text-sm text-muted-foreground">Esqueceu o PIN? Só limpando os dados do site. Os lançamentos que você não salvou numa cópia se perdem.</p>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default PinLock
