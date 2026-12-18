import { Eye } from 'lucide-react'
import { Button } from './ui/button'
import { leaveDemo } from '../utils/demo'
import { navigate } from '../utils/route'

// Faixa fixa no modo exemplo (RF-07): deixa claro que os números são de mentira
// e que, ao sair ou criar a conta, tudo o que foi mexido aqui some.
function DemoBar() {
    const go = (path) => {
        leaveDemo()
        navigate(path)
    }
    return (
        <div role="region" aria-label="Modo exemplo" className="mx-4 mt-4 flex flex-col gap-3 rounded-md border border-warning/40 bg-warning/10 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
                <Eye className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
                {/* Crítica de 2026-12-18: o aviso pesava ~165 px antes do título; agora são duas linhas curtas. */}
                <p className="text-pretty"><span className="font-medium">Você está vendo um exemplo.</span> Números de mentira, só neste aparelho. Ao sair, tudo some.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
                <Button size="sm" onClick={() => go('/entrar?modo=criar')}>Criar minha conta</Button>
                <Button size="sm" variant="ghost" onClick={() => go('/')}>Sair do exemplo</Button>
            </div>
        </div>
    )
}

export default DemoBar
