import { Check, MessageCircle } from 'lucide-react'
import { Button } from './ui/button'
import { whatsappChargeLink } from '../utils/receivables'

// Botões "Cobrar" (abre o WhatsApp com a mensagem pronta) e "Recebi" para uma venda fiado.
function ReceivableActions({ income, onMarkReceived }) {
    return (
        <div className="flex gap-2">
            <Button size="sm" variant="outline" asChild>
                <a href={whatsappChargeLink(income)} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Cobrar
                </a>
            </Button>
            <Button size="sm" variant="outline" onClick={() => onMarkReceived(income)}>
                <Check className="h-4 w-4" />
                Recebi
            </Button>
        </div>
    )
}

export default ReceivableActions
