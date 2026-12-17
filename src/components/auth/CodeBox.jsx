import { useState } from 'react'
import { Copy, Download } from 'lucide-react'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Label } from '../ui/label'
import { deliverFile } from '../../utils/fileDelivery'

// Mostra um código (recuperação, outro aparelho, pessoa de confiança) com "Copiar" e "Salvar em arquivo".
function CodeBox({ code, title, children, onDone, doneLabel = 'Guardei o código' }) {
    const [copied, setCopied] = useState(false)
    const [saved, setSaved] = useState(false)
    return (
        <div className="space-y-3 rounded-lg border-2 border-primary p-4">
            <p className="font-medium">{title}</p>
            <p className="select-all text-center font-mono text-xl font-semibold tracking-wider" aria-label={`Código: ${code.split('').join(' ')}`}>
                {/* Quebra só entre os grupos, nunca no meio de um. */}
                {code.split('-').map((part, index, all) => (
                    <span key={index} className="inline-block whitespace-nowrap">{part}{index < all.length - 1 && '-'}</span>
                ))}
            </p>
            {children}
            <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={async () => {
                    try {
                        await navigator.clipboard.writeText(code)
                        setCopied(true)
                    } catch {
                        setCopied(false)
                    }
                }}>
                    <Copy className="h-4 w-4" />{copied ? 'Copiado' : 'Copiar'}
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => deliverFile(
                    new File([`Código de recuperação do Budget App\n\n${code}\n\nGuarde num lugar seguro. Sem ele (e sem um aparelho já ligado), a cópia na conta não abre.\nO Budget App nunca pede este código por telefone ou WhatsApp.\n`], 'budget-app-codigo-de-recuperacao.txt', { type: 'text/plain' }),
                    { title: 'Código de recuperação do Budget App' }
                )}>
                    <Download className="h-4 w-4" />Salvar em arquivo
                </Button>
            </div>
            {onDone && (
                <>
                    <div className="flex items-start gap-2">
                        <Checkbox id="code-saved" checked={saved} onCheckedChange={(value) => setSaved(value === true)} />
                        <Label htmlFor="code-saved">{doneLabel}</Label>
                    </div>
                    <Button type="button" disabled={!saved} onClick={onDone}>Pronto</Button>
                </>
            )}
        </div>
    )
}

export default CodeBox
