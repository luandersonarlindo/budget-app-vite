import { Upload } from 'lucide-react'
import { Button } from './ui/button'
import { OLD_ADDRESS, isOldSite } from '../utils/address'
import { hasUserData } from '../utils/backup'

// Sem a tela de Início, quem chega ao endereço novo ainda sem dados e pode ter usado o site antigo vê este aviso recolhido (RF-05).
function RestoreHint({ onGo }) {
    if (isOldSite() || hasUserData()) return null
    return (
        <details className="mb-4 rounded-xl border bg-card px-4 text-sm">
            <summary className="flex min-h-11 cursor-pointer items-center py-2 font-medium">Já tenho uma cópia ou usava outro endereço</summary>
            <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <p>
                    Se você usava o Budget App em {OLD_ADDRESS}, seus lançamentos ficaram lá. Abra o endereço antigo,
                    toque em "Salvar cópia agora" e traga o arquivo para cá.
                </p>
                <Button variant="outline" onClick={() => onGo('about')}>
                    <Upload className="h-4 w-4" />
                    Restaurar cópia
                </Button>
            </div>
        </details>
    )
}

export default RestoreHint
