import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import PageHeader from './patterns/PageHeader'
import BackupActions from './BackupActions'
import { TrustContent } from './legal/TrustPage'
import PinSettings from './PinSettings'
import { PIN_SETTINGS_EVENT } from './QuickExitButton'
import { FileDown } from 'lucide-react'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Switch } from './ui/switch'
import { exportCSVBudgets, exportCSVBusiness } from '../utils/exportImport'
import { setLabs, useLabs } from '../utils/features'
import AlertsToggle from './AlertsToggle'

const readList = (key) => {
    try {
        const value = JSON.parse(localStorage.getItem(key) || '[]')
        return Array.isArray(value) ? value : []
    } catch {
        return []
    }
}

// Planilhas da casa e do negócio, no mesmo lugar da cópia (docs/analise-essencia.md).
function Spreadsheets() {
    const budgets = readList('budgets')
    const periods = readList('businessPeriods')
    if (budgets.length === 0 && periods.length === 0) return null
    return (
        <div className="space-y-2 border-t pt-4">
            <p>A planilha abre no Excel e no Google Planilhas, sem o app.</p>
            <div className="flex flex-wrap gap-2">
                {budgets.length > 0 && (
                    <Button variant="outline" onClick={() => exportCSVBudgets(budgets, 'dinheiro-de-casa.csv')}><FileDown className="h-4 w-4" />Planilha da casa</Button>
                )}
                {periods.length > 0 && (
                    <Button variant="outline" onClick={() => exportCSVBusiness(periods, 'meu-negocio.csv')}><FileDown className="h-4 w-4" />Planilha do negócio</Button>
                )}
            </div>
        </div>
    )
}

// O que foi congelado em 2026-12-05 continua aqui, desligado por padrão.
function LabsToggle() {
    const on = useLabs()
    return (
        <div className="flex items-start gap-3">
            <Switch id="labs" checked={on} onCheckedChange={setLabs} />
            <div className="grid gap-1">
                <Label htmlFor="labs">Recursos em teste</Label>
                <p className="text-xs text-muted-foreground">
                    Dividir com outra pessoa por convite (casa, sócio, caixa e contador), comissão e gorjeta, venda parcelada no
                    cartão e semana a semana. Ainda em teste e sem revisão de segurança de fora.
                </p>
            </div>
        </div>
    )
}

function AboutPage() {
    return (
        <div className="mx-auto max-w-2xl space-y-4">
            <PageHeader title="Sobre e privacidade" description="Primeiro, como não perder seus lançamentos. Depois, quem responde pelo app." />

            <Card>
                <CardHeader>
                    <CardTitle>Proteger meus dados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <p>
                        Seus lançamentos ficam neste celular. Se você limpar os dados do navegador, usar aba anônima ou trocar de
                        celular, eles somem. Salve uma cópia de tudo e guarde o arquivo (dá para mandar para o seu WhatsApp ou
                        Drive). Em outro aparelho, "Restaurar cópia" traz tudo de volta.
                    </p>
                    <BackupActions />
                    <Spreadsheets />
                    <div className="border-t pt-4">
                        <PinSettings onChange={() => window.dispatchEvent(new Event(PIN_SETTINGS_EVENT))} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Avisos deste aparelho</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                    <AlertsToggle />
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
                </CardContent>
            </Card>

            <Card>
                <CardContent className="pt-6 text-sm">
                    <LabsToggle />
                </CardContent>
            </Card>
        </div>
    )
}

export default AboutPage
