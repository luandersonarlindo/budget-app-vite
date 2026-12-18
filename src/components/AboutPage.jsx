import ThemeToggle from './ThemeToggle'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { CONTROLLER } from '../utils/company'
import { href } from '../utils/route'
import PageHeader from './patterns/PageHeader'
import BackupActions from './BackupActions'
import { TrustContent } from './legal/TrustPage'
import PinSettings from './PinSettings'
import { PIN_SETTINGS_EVENT } from '../utils/pin'
import { FileDown } from 'lucide-react'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Switch } from './ui/switch'
import { exportCSVBudgets, exportCSVBusiness } from '../utils/exportImport'
import { setLabs, useLabs } from '../utils/features'
import AlertsToggle from './AlertsToggle'
import { readJSON } from '../utils/storage'

const readList = (key) => {
    const value = readJSON(key, [])
    return Array.isArray(value) ? value : []
}

// Planilha de cada função, na opção da própria função (Perfil). Abre no Excel e no Google Planilhas, sem o app.
function SheetOption({ storageKey, empty, label, file, exporter }) {
    const list = readList(storageKey)
    return (
        <div className="space-y-3 text-sm">
            <p>A planilha abre no Excel e no Google Planilhas, sem o app.</p>
            {list.length > 0
                ? <Button variant="outline" className="min-h-11" onClick={() => exporter(list, file)}><FileDown className="h-4 w-4" />{label}</Button>
                : <p className="text-muted-foreground">{empty}</p>}
        </div>
    )
}

export function HomeOptions() {
    return (
        <>
            <PageHeader title="Dinheiro de casa" description="Opções do que você anota da casa." />
            <Card>
                <CardHeader><CardTitle>Levar os meses para uma planilha</CardTitle></CardHeader>
                <CardContent>
                    <SheetOption storageKey="budgets" label="Planilha da casa" file="dinheiro-de-casa.csv" exporter={exportCSVBudgets} empty="Ainda não há mês anotado para baixar." />
                </CardContent>
            </Card>
        </>
    )
}

export function BusinessOptions() {
    return (
        <>
            <PageHeader title="Meu negócio" description="Opções do que você anota do negócio." />
            <Card>
                <CardHeader><CardTitle>Levar os meses para uma planilha</CardTitle></CardHeader>
                <CardContent>
                    <SheetOption storageKey="businessPeriods" label="Planilha do negócio" file="meu-negocio.csv" exporter={exportCSVBusiness} empty="Ainda não há mês anotado para baixar." />
                </CardContent>
            </Card>
        </>
    )
}

// Tela clara ou escura, PIN e avisos: o que vale só para este aparelho.
export function PhoneOptions() {
    return (
        <>
            <PageHeader title="Neste celular" description="O que vale só para este aparelho." />
            <Card>
                <CardContent className="space-y-5 text-sm">
                    <div className="space-y-2">
                        <h2 className="text-base font-semibold">Tela clara ou escura</h2>
                        <ThemeToggle />
                    </div>
                    <div className="space-y-2 border-t pt-5">
                        <h2 className="text-base font-semibold">Proteger o celular com PIN</h2>
                        <PinSettings onChange={() => window.dispatchEvent(new Event(PIN_SETTINGS_EVENT))} />
                    </div>
                    <div className="space-y-2 border-t pt-5">
                        <h2 className="text-base font-semibold">Avisos deste aparelho</h2>
                        <AlertsToggle />
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

// O que foi congelado em 2026-12-05 continua aqui, desligado por padrão.
function LabsToggle() {
    const on = useLabs()
    return (
        <div className="flex items-start gap-3">
            <Switch id="labs" checked={on} onCheckedChange={setLabs} />
            <div className="grid gap-1">
                <Label htmlFor="labs" className="-my-2 py-2">Recursos em teste</Label>
                <p className="text-sm text-muted-foreground text-pretty">
                    Dividir com outra pessoa por convite (casa, sócio, caixa e contador), comissão e gorjeta, venda parcelada no
                    cartão e semana a semana. Ainda em teste e sem revisão de segurança de fora.
                </p>
            </div>
        </div>
    )
}

function AboutPage() {
    return (
        <div className="space-y-4">
            <PageHeader title="Sobre e privacidade" description="Como não perder seus lançamentos e quem responde pelo app." />

            <Card>
                <CardHeader>
                    <CardTitle>Salvar uma cópia dos meus dados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <p>
                        Seus lançamentos ficam neste celular. Se você limpar os dados do navegador, usar aba anônima ou trocar de
                        celular, eles somem. Salve uma cópia de tudo e guarde o arquivo (dá para mandar para o seu WhatsApp ou
                        Drive). Em outro aparelho, "Restaurar cópia" traz tudo de volta. A cópia automática, na conta, fica em "Minha conta".
                    </p>
                    <BackupActions />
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
                    <details>
                        <summary className="flex min-h-11 cursor-pointer items-center font-medium text-destaque underline underline-offset-4">Ler mais</summary>
                        <p className="mt-1">
                            Não temos atendimento por telefone. Se alguém disser que é do Budget App e pedir qualquer código ou dinheiro,
                            é golpe: desligue e não passe nada. A senha da cópia e o PIN são só seus; não conte para ninguém.
                        </p>
                    </details>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Quem responde pelo Budget App</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <p>
                        Um projeto de uma pessoa só, sem propaganda e sem venda de dados. O site funciona sem internet depois de aberto
                        uma vez, e os avisos são montados no próprio celular.
                    </p>
                    <details className="group">
                        <summary className="flex min-h-11 cursor-pointer items-center font-medium text-destaque underline underline-offset-4">
                            Ler tudo: quem paga, onde ficam os dados e como levar tudo embora
                        </summary>
                        <div className="mt-3 space-y-4 [&_h2]:text-base">
                            <TrustContent inApp />
                        </div>
                    </details>
                    <div className="space-y-2 border-t pt-4">
                        <p className="font-semibold">Responsável pelos seus dados</p>
                        <p className="text-muted-foreground">{CONTROLLER.name} · {CONTROLLER.role}</p>
                        <p>Dúvida, correção ou pedido sobre seus dados (resposta em até 15 dias):</p>
                        <p><a className="inline-flex min-h-11 items-center underline [overflow-wrap:anywhere]" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a></p>
                        <p className="flex flex-wrap gap-x-4">
                            <a className="inline-flex min-h-11 items-center underline" href={href('/privacidade')} target="_blank" rel="noreferrer">Política de Privacidade</a>
                            <a className="inline-flex min-h-11 items-center underline" href={href('/termos')} target="_blank" rel="noreferrer">Termos de Uso</a>
                            <a className="inline-flex min-h-11 items-center underline" href={href('/quem-responde')} target="_blank" rel="noreferrer">Quem responde pelo app</a>
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="text-sm">
                    <LabsToggle />
                </CardContent>
            </Card>

            <p className="px-1 text-sm text-muted-foreground">
                Ilustrações: Amico, de <a className="inline-flex min-h-11 items-center underline" href="https://storyset.com/illustration/amico" target="_blank" rel="noreferrer">Storyset</a>.
            </p>
        </div>
    )
}

export default AboutPage
