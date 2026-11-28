import { useState } from 'react'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { checkPin, hasPin, pinSupported, quickExitEnabled, removePin, setPin, setQuickExitEnabled, validPin } from '../utils/pin'

// Configuração do PIN e do "Sair rápido" (RF-36), na página "Sobre e privacidade".
function PinSettings({ onChange }) {
    const [active, setActive] = useState(hasPin)
    const [exitOn, setExitOn] = useState(quickExitEnabled)
    const [editing, setEditing] = useState(false)
    const [first, setFirst] = useState('')
    const [second, setSecond] = useState('')
    const [current, setCurrent] = useState('')
    const [message, setMessage] = useState(null)

    function refresh() {
        setActive(hasPin())
        setExitOn(quickExitEnabled())
        onChange?.()
    }

    async function save() {
        if (!validPin(first)) return setMessage({ ok: false, text: 'O PIN precisa ter de 4 a 6 números.' })
        if (first !== second) return setMessage({ ok: false, text: 'Os dois PINs não são iguais.' })
        await setPin(first)
        setEditing(false)
        setFirst('')
        setSecond('')
        setMessage({ ok: true, text: 'PIN ligado. Ele vai ser pedido sempre que o site for aberto.' })
        refresh()
    }

    async function turnOff() {
        if (!(await checkPin(current))) return setMessage({ ok: false, text: 'PIN errado.' })
        removePin()
        setCurrent('')
        setMessage({ ok: true, text: 'PIN desligado.' })
        refresh()
    }

    const pinInput = (id, label, value, setValue) => (
        <div className="max-w-[10rem]">
            <Label className="mb-2" htmlFor={id}>{label}</Label>
            <Input id={id} type="password" inputMode="numeric" autoComplete="off" maxLength={6} value={value} onChange={(event) => setValue(event.target.value.replace(/\D/g, ''))} />
        </div>
    )

    return (
        <div className="space-y-3">
            <p className="font-medium">Celular dividido com alguém</p>
            {!pinSupported() ? (
                <p className="text-sm text-muted-foreground">O PIN só funciona no endereço seguro do site (que começa com https).</p>
            ) : active ? (
                <div className="space-y-2">
                    <p className="text-sm">O PIN está ligado.</p>
                    <div className="flex flex-wrap items-end gap-2">
                        {pinInput('pin-current', 'PIN atual', current, setCurrent)}
                        <Button variant="outline" onClick={turnOff}>Desligar o PIN</Button>
                    </div>
                </div>
            ) : editing ? (
                <form
                    className="space-y-2"
                    onSubmit={(event) => {
                        event.preventDefault()
                        save()
                    }}
                >
                    <div className="flex flex-wrap gap-2">
                        {pinInput('pin-new', 'Novo PIN', first, setFirst)}
                        {pinInput('pin-repeat', 'Repita o PIN', second, setSecond)}
                    </div>
                    <div className="flex gap-2">
                        <Button type="submit">Ligar o PIN</Button>
                        <Button type="button" variant="ghost" onClick={() => setEditing(false)}>Cancelar</Button>
                    </div>
                </form>
            ) : (
                <Button variant="outline" onClick={() => { setEditing(true); setMessage(null) }}>Pedir um PIN para abrir o site</Button>
            )}
            <p className="text-xs text-muted-foreground">
                O PIN impede que outra pessoa abra o site neste celular. Se esquecer o PIN, só dá para voltar limpando os dados do site; por isso, salve uma cópia antes.
            </p>

            <div className="flex items-start gap-2">
                <Checkbox
                    id="quick-exit"
                    checked={exitOn}
                    disabled={active}
                    onCheckedChange={(value) => {
                        setQuickExitEnabled(value === true)
                        refresh()
                    }}
                />
                <div className="grid gap-1">
                    <Label htmlFor="quick-exit">Mostrar o botão "Sair rápido" no topo</Label>
                    <p className="text-xs text-muted-foreground">
                        Um toque troca a tela por uma busca da previsão do tempo{active ? ' e trava o site com o PIN' : ''}. Com o PIN ligado, o botão aparece sempre.
                    </p>
                </div>
            </div>

            <p role="status" aria-live="polite" className={`text-sm font-medium ${message?.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                {message?.text}
            </p>
        </div>
    )
}

export default PinSettings
