import { useState } from 'react'
import { Users } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { formatCurrency } from '../../utils/formatters'
import { normalizeSplit, settleUp } from '../../utils/split'

const SHARES = [50, 60, 70]

// RF-19: quem pagou o quê e o acerto do mês, num celular só. Sem placar de quem gastou mais (RF-47).
function SplitPanel({ budget, onChange }) {
    const split = normalizeSplit(budget.split)
    const [editing, setEditing] = useState(false)
    const [first, setFirst] = useState(split?.people[0] || '')
    const [second, setSecond] = useState(split?.people[1] || '')
    const [share, setShare] = useState(split?.share ?? 50)
    const [error, setError] = useState(null)

    function save() {
        const next = normalizeSplit({ people: [first, second], share })
        if (!next) {
            setError('Escreva o nome das duas pessoas.')
            return
        }
        onChange(next)
        setEditing(false)
        setError(null)
    }

    if (!split && !editing) {
        return (
            <Card className="mb-6">
                <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 shrink-0" />
                        Divide as contas com alguém? Anote quem pagou cada gasto e veja o acerto do mês.
                    </p>
                    <Button variant="outline" onClick={() => setEditing(true)}>Dividir as contas</Button>
                </CardContent>
            </Card>
        )
    }

    if (editing) {
        return (
            <Card className="mb-6">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base"><Users className="h-4 w-4" />Dividir as contas</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); save() }}>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <Label className="mb-2" htmlFor="split-first">Primeira pessoa</Label>
                                <Input id="split-first" value={first} placeholder="Ex.: Rafael" onChange={(event) => setFirst(event.target.value)} />
                            </div>
                            <div>
                                <Label className="mb-2" htmlFor="split-second">Segunda pessoa</Label>
                                <Input id="split-second" value={second} placeholder="Ex.: Thaís" onChange={(event) => setSecond(event.target.value)} />
                            </div>
                        </div>
                        <fieldset>
                            <legend className="mb-2 text-sm font-medium">Como dividir</legend>
                            <div className="flex flex-wrap gap-2">
                                {SHARES.map((value) => (
                                    <Button key={value} type="button" variant={share === value ? 'default' : 'outline'} aria-pressed={share === value} onClick={() => setShare(value)}>
                                        {value}/{100 - value}
                                    </Button>
                                ))}
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {first || 'A primeira pessoa'} paga {share}% e {second || 'a segunda'} paga {100 - share}% dos gastos do mês.
                            </p>
                        </fieldset>
                        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">{error}</p>
                        <div className="flex flex-wrap gap-2">
                            <Button type="submit">Salvar</Button>
                            <Button type="button" variant="ghost" onClick={() => setEditing(false)}>Cancelar</Button>
                            {split && (
                                <Button type="button" variant="ghost" onClick={() => { onChange(null); setEditing(false) }}>Parar de dividir</Button>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>
        )
    }

    const result = settleUp(budget)
    const [a, b] = result.people
    return (
        <Card className="mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base"><Users className="h-4 w-4" />Acerto do mês</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
                <p className="text-base font-semibold">
                    {result.debtor === null
                        ? 'Ninguém deve nada: está tudo certo.'
                        : `${result.people[result.debtor]} deve ${formatCurrency(result.amount)} a ${result.people[result.creditor]}.`}
                </p>
                <p className="text-muted-foreground">
                    Gastos do mês: {formatCurrency(result.total)}, divididos {result.share}/{100 - result.share}.
                    {' '}{a} pagou {formatCurrency(result.paid[0])} (a parte é {formatCurrency(result.fair[0])}).
                    {' '}{b} pagou {formatCurrency(result.paid[1])} (a parte é {formatCurrency(result.fair[1])}).
                </p>
                <p className="text-muted-foreground">Em cada gasto, escolha quem pagou. Sem escolha, conta como {a}.</p>
                <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>Mudar nomes ou divisão</Button>
            </CardContent>
        </Card>
    )
}

export default SplitPanel
