import { House, Store } from 'lucide-react'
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
            <div>
                <h2 className="text-2xl font-bold">O que você quer anotar?</h2>
                <p className="text-muted-foreground">Não pede cadastro nem CPF. Tudo fica guardado só neste aparelho.</p>
            </div>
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
        </div>
    )
}

export default Home
