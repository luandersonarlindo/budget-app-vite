import { useState } from 'react'
import { Eye } from 'lucide-react'
import { Button } from './ui/button'
import ConfirmDialog from './ui/confirm-dialog'
import { leaveDemo } from '../utils/demo'
import { navigate } from '../utils/route'

// Faixa no modo exemplo (RF-07): deixa claro que os números são de mentira e que,
// ao sair ou criar a conta, tudo o que foi mexido aqui some.
// Crítica de 2026-12-18: uma linha de texto e os botões logo abaixo (antes ~165 px, agora ~90 px); "Sair do exemplo"
// pede confirmação, porque apaga o que a pessoa mexeu, e fica com peso de link: o único botão cheio é "Criar minha conta".
function DemoBar() {
    const [confirming, setConfirming] = useState(false)
    const go = (path) => {
        leaveDemo()
        navigate(path)
    }
    return (
        <>
            <div role="region" aria-label="Modo exemplo" className="mx-4 mt-2 flex flex-col gap-0 rounded-md border border-warning/40 bg-warning/10 px-3 py-1.5 text-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-2 text-pretty">
                    <Eye className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
                    <span><span className="font-medium">Exemplo:</span> números de mentira, só neste aparelho.</span>
                </p>
                <div className="flex shrink-0 flex-wrap gap-2">
                    <Button size="sm" onClick={() => go('/entrar?modo=criar')}>Criar minha conta</Button>
                    <Button size="sm" variant="link" className="text-foreground" onClick={() => setConfirming(true)}>Sair do exemplo</Button>
                </div>
            </div>
            <ConfirmDialog
                open={confirming}
                title="Sair do exemplo?"
                description="Os números de mentira e tudo o que você mexeu aqui somem. Para guardar o que anotar de verdade, crie a conta."
                // A opção segura é o botão cheio; "Sair do exemplo" fica contornado (crítica de 2026-12-18).
                confirmLabel="Continuar vendo"
                cancelLabel="Sair do exemplo"
                destructive={false}
                onConfirm={() => setConfirming(false)}
                onCancel={() => go('/')}
            />
        </>
    )
}

export default DemoBar
