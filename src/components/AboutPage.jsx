import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import PageHeader from './patterns/PageHeader'
import BackupActions from './BackupActions'
import { TrustContent } from './legal/TrustPage'
import PinSettings from './PinSettings'
import { PIN_SETTINGS_EVENT } from './QuickExitButton'

function AboutPage() {
    return (
        <div className="mx-auto max-w-2xl space-y-4">
            <PageHeader title="Sobre o Budget App" description="Quem responde pelo app, onde ficam seus dados, como levar tudo embora e as configurações deste aparelho." className="mb-0" />

            <Card>
                <CardHeader>
                    <CardTitle>Quem responde pelo Budget App</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm [&_h2]:text-base">
                    <TrustContent inApp />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Cópia e senha deste aparelho</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>
                        Depois de aberto uma vez, o site funciona sem internet. Se você ligar os avisos, eles são
                        montados no próprio celular, também sem enviar nada.
                    </p>
                    <p>
                        Sem a cópia automática, se você limpar os dados do navegador, usar aba anônima ou trocar de
                        celular, os lançamentos somem. Para não perder, salve uma cópia de tudo e guarde o
                        arquivo (no celular dá para mandar direto para o seu WhatsApp ou Drive). Em outro
                        aparelho, use "Restaurar cópia" para trazer tudo de volta.
                    </p>
                    <BackupActions />
                    <div className="border-t pt-4">
                        <PinSettings onChange={() => window.dispatchEvent(new Event(PIN_SETTINGS_EVENT))} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Cuidado com golpes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>
                        <strong>O Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco.</strong>
                    </p>
                    <p>
                        Não temos atendimento por telefone. Se alguém disser que é do Budget App e pedir qualquer código ou dinheiro,
                        é golpe: desligue e não passe nada. A senha da cópia e o PIN são só seus; não conte para ninguém.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}

export default AboutPage
