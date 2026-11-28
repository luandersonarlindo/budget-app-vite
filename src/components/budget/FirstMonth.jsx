import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import FieldError from '../ui/field-error'
import { maskCurrency, parseUserValue } from '../../utils/formatters'
import { monthKey, monthLabel } from '../../utils/months'
import { parseQuickEntry } from '../../utils/quickEntry'
import MicButton from '../MicButton'

// Primeira tela de quem ainda não tem nenhum mês (RF-01): uma pergunta só, sem a palavra "orçamento".
// Depois de "Começar", o mês abre direto, com o lançamento rápido (RF-03).
function FirstMonth({ onCreate, onDetailed }) {
    const month = monthKey()
    const [valor, setValor] = useState('')
    const [nome, setNome] = useState(monthLabel(month))
    const [errors, setErrors] = useState({})

    function start() {
        const value = parseUserValue(valor)
        const nextErrors = {}
        if (!valor || !(value > 0)) nextErrors.valor = 'Escreva quanto dinheiro entra no mês. Ex.: 1.518,00'
        if (!nome.trim()) nextErrors.nome = 'Escreva o nome do mês. Ex.: Novembro 2026'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return
        onCreate({ name: nome.trim(), value, month })
    }

    return (
        <Card className="max-w-xl">
            <CardHeader>
                <CardTitle className="text-2xl">Quanto entra neste mês?</CardTitle>
                <CardDescription>
                    Some o salário, os bicos e os benefícios. Depois é só anotar os gastos.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    className="space-y-4"
                    onSubmit={(event) => {
                        event.preventDefault()
                        start()
                    }}
                >
                    <div>
                        <Label className="mb-2 text-base" htmlFor="first-month-value">Quanto entra (R$)</Label>
                        <div className="flex gap-2">
                            <Input
                                id="first-month-value"
                                className="h-12 text-lg"
                                inputMode="numeric"
                                placeholder="0,00"
                                value={valor}
                                aria-invalid={Boolean(errors.valor)}
                                aria-describedby="first-month-value-help first-month-value-error"
                                onChange={(event) => setValor(maskCurrency(event.target.value))}
                            />
                            <MicButton
                                label="Falar o valor"
                                onText={(spoken) => {
                                    const { value } = parseQuickEntry(spoken)
                                    if (value > 0) {
                                        setValor(maskCurrency(value.toFixed(2)))
                                        setErrors((prev) => ({ ...prev, valor: null }))
                                    } else {
                                        setErrors((prev) => ({ ...prev, valor: `Ouvi "${spoken}", mas não achei o valor. Fale só o número, por exemplo: mil quinhentos e dezoito.` }))
                                    }
                                }}
                                onError={(message) => setErrors((prev) => ({ ...prev, valor: message }))}
                            />
                        </div>
                        <p id="first-month-value-help" className="mt-1 text-sm text-muted-foreground">Ex.: 1.518,00</p>
                        <FieldError id="first-month-value-error" message={errors.valor} />
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="first-month-name">Nome do mês</Label>
                        <Input
                            id="first-month-name"
                            value={nome}
                            aria-invalid={Boolean(errors.nome)}
                            aria-describedby="first-month-name-error"
                            onChange={(event) => setNome(event.target.value)}
                        />
                        <FieldError id="first-month-name-error" message={errors.nome} />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button type="submit" size="lg">Começar</Button>
                        <Button type="button" variant="ghost" onClick={onDetailed}>
                            Quero escolher os tipos de gasto
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}

export default FirstMonth
