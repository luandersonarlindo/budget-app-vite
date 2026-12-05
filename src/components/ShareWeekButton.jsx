import { MessageCircle } from 'lucide-react'
import { Button } from './ui/button'
import { whatsappShareLink } from '../utils/weekSummary'

// RF-32: abre o WhatsApp com o resumo pronto; a pessoa escolhe para quem mandar.
// O texto quebra linha no celular (antes o botão saía para fora do cartão).
function ShareWeekButton({ getText, label = 'Mandar o resumo da semana no WhatsApp', variant = 'outline', size }) {
    return (
        <Button
            variant={variant}
            size={size}
            className="h-auto min-h-9 whitespace-normal text-left"
            onClick={() => window.open(whatsappShareLink(getText()), '_blank', 'noopener')}
        >
            <MessageCircle className="h-4 w-4 shrink-0" />
            {label}
        </Button>
    )
}

export default ShareWeekButton
