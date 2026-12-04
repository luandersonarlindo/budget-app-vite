import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import PageHeader from './patterns/PageHeader'
import BackupActions from './BackupActions'
import { CONTROLLER } from '../utils/company'
import { href } from '../utils/route'
import PinSettings from './PinSettings'
import { PIN_SETTINGS_EVENT } from './QuickExitButton'

const AUTHOR_NAME = 'Luanderson Arlindo'
const REPO_URL = 'https://github.com/luandersonarlindo/budget-app-vite'
// Deixe vazio para não mostrar e-mail na página.
const CONTACT_EMAIL = 'companysexteto@gmail.com'

function AboutPage() {
    return (
        <div className="mx-auto max-w-2xl space-y-4">
            <PageHeader title="Sobre o Budget App" description="Quem fez, como seus dados são guardados e as configurações deste aparelho." className="mb-0" />

            <Card>
                <CardHeader>
                    <CardTitle>Quem fez</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>
                        Projeto independente, feito e mantido por <strong>{AUTHOR_NAME}</strong>, de {CONTROLLER.city}.
                        É gratuito, não tem propaganda e não oferece empréstimo nem crédito.
                    </p>
                    <p>
                        Quem paga a conta, onde ficam os dados, quem conferiu a segurança e como levar tudo embora:{' '}
                        <a className="font-medium underline" href={href('/quem-responde')} target="_blank" rel="noreferrer">Quem responde pelo app</a>.
                    </p>
                    <p>
                        O código é aberto e pode ser conferido por qualquer pessoa no{' '}
                        <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Seus dados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>
                        Para entrar, pedimos só o e-mail (ou a conta Google). Não pedimos CPF nem dados do banco.
                        Tudo o que você lança fica guardado <strong>neste aparelho</strong>. O servidor guarda só o seu
                        nome, e-mail e a sessão de entrada.
                    </p>
                    <p>
                        Se você ligar a <strong>cópia automática</strong> (em "Minha conta"), seus lançamentos sobem
                        <strong> trancados no seu aparelho</strong>, com uma chave que só os seus aparelhos e o seu código de
                        recuperação abrem. Nem quem cuida do servidor consegue ler. Se perder todos os aparelhos e o código, a
                        cópia não tem como ser aberta.
                    </p>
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

            <Card>
                <CardHeader>
                    <CardTitle>Contato</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p>
                        Responsável pelos dados (DPO): {CONTROLLER.name} ({CONTROLLER.city}),{' '}
                        <a className="underline" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a>.{' '}
                        Leia a <a className="underline" href={href('/privacidade')} target="_blank" rel="noreferrer">Política de Privacidade</a> e os{' '}
                        <a className="underline" href={href('/termos')} target="_blank" rel="noreferrer">Termos de Uso</a>.
                    </p>
                    <p>
                        Achou um erro ou tem uma sugestão? Abra um pedido em{' '}
                        <a className="underline" href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
                            {REPO_URL.replace('https://', '')}/issues
                        </a>.
                    </p>
                    {CONTACT_EMAIL && (
                        <p>
                            Ou escreva para{' '}
                            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default AboutPage
