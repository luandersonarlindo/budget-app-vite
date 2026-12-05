import { House, Store, Upload } from 'lucide-react'
import PageHeader from './patterns/PageHeader'
import { Button } from './ui/button'
import { OLD_ADDRESS, isOldSite } from '../utils/address'
import { hasUserData } from '../utils/backup'
import { Card, CardContent } from './ui/card'

// Tela de início (RF-05): dois cartões grandes em vez de um menu escondido.
// "Onde boto o que entra?" e "Negócio escondido" foram dúvidas repetidas na simulação 6.
const OPTIONS = [
    {
        module: 'budget',
        icon: House,
        title: 'Meu dinheiro de casa',
        text: 'Salário, contas da casa, mercado e o que sobra no mês.'
    },
    {
        module: 'business',
        icon: Store,
        title: 'Meu negócio / vendas',
        text: 'O que vendi, o que gastei, o fiado e se o mês deu lucro.'
    }
]

function Home({ onChoose }) {
    return (
        <div className="max-w-3xl space-y-4">
            <PageHeader title="O que você quer anotar?" description="Seus lançamentos ficam guardados neste aparelho." className="mb-2" />
            <div className="grid gap-4 sm:grid-cols-2">
                {OPTIONS.map((option) => (
                    <button
                        key={option.module}
                        type="button"
                        className="text-left rounded-xl focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        onClick={() => onChoose(option.module)}
                    >
                        <Card className="h-full transition-shadow hover:shadow-md">
                            <CardContent className="flex flex-col gap-3 pt-6">
                                <option.icon className="h-10 w-10 text-primary" aria-hidden="true" />
                                <span className="text-xl font-semibold">{option.title}</span>
                                <span className="text-muted-foreground">{option.text}</span>
                            </CardContent>
                        </Card>
                    </button>
                ))}
            </div>
            {/* Endereço novo, ainda sem dados: pode ser quem usava o site antigo. Fica recolhido para quem é novo. */}
            {!isOldSite() && !hasUserData() && (
                <details className="rounded-xl border bg-card px-4 text-sm">
                    <summary className="flex min-h-11 cursor-pointer items-center py-2 font-medium">Já tenho uma cópia ou usava outro endereço</summary>
                    <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
                        <p>
                            Se você usava o Budget App em {OLD_ADDRESS}, seus lançamentos ficaram lá. Abra o endereço antigo,
                            toque em "Salvar cópia agora" e traga o arquivo para cá.
                        </p>
                        <Button variant="outline" onClick={() => onChoose('about')}>
                            <Upload className="h-4 w-4" />
                            Restaurar cópia
                        </Button>
                    </div>
                </details>
            )}
        </div>
    )
}

export default Home
