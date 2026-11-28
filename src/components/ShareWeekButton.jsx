import { MessageCircle } from 'lucide-react'
import { Button } from './ui/button'
import { whatsappShareLink } from '../utils/weekSummary'

// RF-32: abre o WhatsApp com o resumo pronto; a pessoa escolhe para quem mandar.
function ShareWeekButton({ getText }) {
    return (
        <Button
            variant="outline"
            onClick={() => window.open(whatsappShareLink(getText()), '_blank', 'noopener')}
        >
            <MessageCircle className="h-4 w-4" />
            Mandar o resumo da semana no WhatsApp
        </Button>
    )
}

export default ShareWeekButton
