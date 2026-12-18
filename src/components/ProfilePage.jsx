import { ChevronRight, House, Info, Smartphone, Store, UserRound } from 'lucide-react'
import { ArrowLeft } from 'lucide-react'
import useBackSteps from '../hooks/useBackSteps'
import PageHeader from './patterns/PageHeader'
import { Button } from './ui/button'
import { Card } from './ui/card'
import AccountPage from './AccountPage'
import AboutPage, { BusinessOptions, HomeOptions, PhoneOptions } from './AboutPage'

// Perfil: a conta e as opções de cada função, num lugar só (pedido de 2026-12-18; no lugar de "Início", "Conta" e "Sobre").
// Cada linha abre a sua parte; "Voltar ao perfil" traz a lista de volta. Sem conta (exemplo, site antigo) a linha da conta some.
const SECTIONS = [
    { id: 'conta', title: 'Minha conta', text: 'Login, cópia automática, aparelhos e seus dados.', icon: UserRound, needsAccount: true },
    { id: 'casa', title: 'Dinheiro de casa', text: 'Planilha dos seus meses.', icon: House },
    { id: 'negocio', title: 'Meu negócio', text: 'Planilha dos seus meses.', icon: Store },
    { id: 'celular', title: 'Neste celular', text: 'Tela clara ou escura, PIN e avisos.', icon: Smartphone },
    { id: 'sobre', title: 'Sobre e privacidade', text: 'Cópia dos dados, golpes e quem responde pelo app.', icon: Info }
]

function ProfilePage({ section, onSection, noAccount, link, onLinkHandled }) {
    const visible = SECTIONS.filter((item) => !(item.needsAccount && noAccount))
    const current = visible.find((item) => item.id === section)
    useBackSteps(current ? 1 : 0, () => onSection(null))

    if (!current) {
        return (
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader title="Perfil" description="Sua conta e as opções de cada parte do app." />
                <Card className="gap-0 py-0">
                    <ul className="divide-y">
                        {visible.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    className="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    onClick={() => onSection(item.id)}
                                >
                                    <item.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-semibold">{item.title}</span>
                                        <span className="block text-sm text-muted-foreground text-pretty">{item.text}</span>
                                    </span>
                                    <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                                </button>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-2xl space-y-4">
            <Button variant="ghost" size="sm" className="-ml-2 min-h-11" onClick={() => onSection(null)}>
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Voltar ao perfil
            </Button>
            {current.id === 'conta' && <AccountPage link={link} onLinkHandled={onLinkHandled} />}
            {current.id === 'casa' && <HomeOptions />}
            {current.id === 'negocio' && <BusinessOptions />}
            {current.id === 'celular' && <PhoneOptions />}
            {current.id === 'sobre' && <AboutPage />}
        </div>
    )
}

export default ProfilePage
