import { Button } from '../ui/button'
import ShareWeekButton from '../ShareWeekButton'
import { monthName } from '../../utils/months'
import { portraitLines, portraitText } from '../../utils/habit'

// RF-57: na virada, o retrato do mês que passou (S2-5: "o fim do mês não entrega nada que faça valer a pena").
// Aparece nos 10 primeiros dias, até a pessoa fechar. Depois, fica no "Mais" da tela do mês.
function MonthPortrait({ portrait, onClose }) {
    return (
        <section aria-label={`Retrato de ${monthName(portrait.month)}`} className="mb-4 space-y-3 rounded-md border border-destaque-borda bg-destaque-suave p-4">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Retrato de {monthName(portrait.month)}</p>
            <ul className="space-y-1">
                {portraitLines(portrait).map((line) => <li key={line}>{line}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2">
                <ShareWeekButton label="Mandar no WhatsApp" getText={() => portraitText(portrait)} />
                <Button variant="ghost" onClick={onClose}>Fechar</Button>
            </div>
        </section>
    )
}

export default MonthPortrait
