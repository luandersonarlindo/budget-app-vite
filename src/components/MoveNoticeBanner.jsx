import { useState } from 'react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { Button } from './ui/button'
import { MOVED_TO, isOldSite } from '../utils/address'
import { hasUserData, saveBackup } from '../utils/backup'

// Só no site antigo (GitHub Pages): o Budget App mudou de endereço e os dados não vão sozinhos.
// Não tem "fechar": quem tem dados aqui precisa levar a cópia antes que este endereço saia do ar.
function MoveNoticeBanner() {
    const [saved, setSaved] = useState(false)
    const [error, setError] = useState(null)
    if (!isOldSite()) return null
    const withData = hasUserData()
    const address = MOVED_TO.replace(/^https?:\/\//, '').replace(/\/$/, '')

    async function save() {
        setError(null)
        try {
            if (await saveBackup()) setSaved(true)
        } catch {
            setError('Não foi possível salvar a cópia. Tente de novo.')
        }
    }

    return (
        <div role="alert" className="mx-4 mt-4 space-y-3 rounded-md border-2 border-primary bg-accent p-4 text-sm text-accent-foreground">
            <p className="flex items-center gap-2 text-base font-semibold">
                <MapPin className="h-5 w-5 shrink-0" />
                O Budget App mudou de endereço: {address}
            </p>
            {withData ? (
                <>
                    <p>Seus lançamentos estão guardados <strong>neste</strong> endereço e não vão sozinhos para o novo. Leve tudo em três passos:</p>
                    <ol className="list-decimal space-y-1 pl-5">
                        <li>Toque em <strong>Salvar cópia agora</strong> e guarde o arquivo (no celular, dá para mandar para o seu WhatsApp ou Drive).</li>
                        <li>Abra o endereço novo.</li>
                        <li>Lá, vá em <strong>Sobre e privacidade</strong>, toque em <strong>Restaurar cópia</strong> e escolha o arquivo.</li>
                    </ol>
                    <div className="flex flex-wrap gap-2">
                        <Button onClick={save} variant={saved ? 'outline' : 'default'}>
                            <Download className="h-4 w-4" />
                            {saved ? 'Salvar de novo' : 'Salvar cópia agora'}
                        </Button>
                        <Button asChild variant={saved ? 'default' : 'outline'}>
                            <a href={MOVED_TO}>
                                Abrir o endereço novo
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </Button>
                    </div>
                    <p role="status" aria-live="polite" className="font-medium">
                        {saved ? 'Cópia salva. Agora abra o endereço novo e use "Restaurar cópia".' : error}
                    </p>
                    <p className="text-xs">Este endereço continua funcionando por enquanto, mas vai sair do ar. Se você usa o app instalado na tela inicial, instale de novo pelo endereço novo.</p>
                </>
            ) : (
                <div className="flex flex-wrap items-center gap-3">
                    <p>Use o endereço novo daqui para a frente.</p>
                    <Button asChild>
                        <a href={MOVED_TO}>
                            Abrir o endereço novo
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </Button>
                </div>
            )}
        </div>
    )
}

export default MoveNoticeBanner
