import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { maskCurrency, parseUserValue } from '../utils/formatters';
import { Alert, AlertDescription } from './ui/alert';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import FieldError from './ui/field-error';
import { monthKey, monthLabel } from '../utils/months';
import { newId } from '../utils/id'

function BudgetForm({ availableCategories, onSave, onCancel, budgetToEdit }) {
    const [nome, setNome] = useState(budgetToEdit?.name || monthLabel(monthKey()))
    // O nome acompanha o mês escolhido até a pessoa mexer nele (rodada 5: o mesmo mês era pedido duas vezes).
    const [nomeMexido, setNomeMexido] = useState(Boolean(budgetToEdit))
    const [mes, setMes] = useState(budgetToEdit?.month || (budgetToEdit ? '' : monthKey()))
    const [valor, setValor] = useState(budgetToEdit ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(budgetToEdit.value) : '')
    const [errors, setErrors] = useState({})
    const [personalizado, setPersonalizado] = useState(false)
    const [categorias, setCategorias] = useState(() => {
        if (budgetToEdit) {
            return availableCategories.map(cat => {
                const catNoOrcamento = budgetToEdit.categories.find(c => c.id === cat.id)
                return catNoOrcamento
                    ? { ...cat, percent: catNoOrcamento.percent, expenses: catNoOrcamento.expenses, selected: true }
                    : { ...cat, percent: cat.defaultPercent || 0, expenses: [], selected: false }
            })
        }
        return availableCategories.map(cat => ({
            ...cat,
            percent: cat.defaultPercent || 0,
            expenses: [],
            selected: true
        }))
    })
    const [formError, setFormError] = useState(null)

    function handleSalvar() {
        const nextErrors = {}
        if (nome.trim() === '') nextErrors.nome = 'Escreva o nome do mês. Ex.: Novembro 2026'
        if (valor === '' || !(parseUserValue(valor) > 0)) nextErrors.valor = 'Escreva quanto dinheiro entra no mês. Ex.: 1.518,00'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        if (personalizado) {
            // O limite de cada tipo é opcional (RF-09): só não pode passar de 100% do que entra.
            const selecionadas = categorias.filter(cat => cat.selected)
            if (selecionadas.length === 0) {
                setFormError('Escolha pelo menos um tipo de gasto.')
                return
            }
            const soma = selecionadas.reduce((acc, cat) => acc + (Number(cat.percent) || 0), 0)
            if (soma > 100) {
                setFormError(`Os limites somam ${soma}%: passam do que entra no mês. Diminua algum (pode deixar em 0, sem limite).`)
                return
            }
        }

        const novoOrcamento = {
            id: budgetToEdit?.id || newId(),
            name: nome.trim(),
            ...(mes ? { month: mes } : {}),
            value: parseUserValue(valor),
            categories: personalizado
                ? categorias.filter(cat => cat.selected).map(cat => ({
                    ...cat,
                    expenses: (cat.expenses || []).map(exp => ({
                        ...exp,
                        id: exp.id || newId()
                    }))
                }))
                : (budgetToEdit
                    ? budgetToEdit.categories.map(cat => ({
                        ...cat,
                        expenses: (cat.expenses || []).map(exp => ({
                            ...exp,
                            id: exp.id || newId()
                        }))
                    }))
                    : availableCategories
                        // Os tipos prontos da lista da pessoa (os novos do RF-09 ou, em quem já usava, os três de antes).
                        .filter(cat => cat.isDefault)
                        .map(cat => ({
                            ...cat,
                            percent: cat.defaultPercent || 0,
                            expenses: []
                        })))
        }

        onSave(novoOrcamento)
        setNome('')
        setValor('')
        setPersonalizado(false)
        setCategorias(availableCategories.map(cat => ({ ...cat, percent: 0, expenses: [] })))
    }

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>{budgetToEdit ? 'Editar mês' : 'Novo mês'}</CardTitle>
                    {!budgetToEdit && (
                        <p className="text-sm text-muted-foreground">
                            Os gastos entram em tipos prontos, como Mercado e comida e Transporte. Se quiser outros, ou um limite para cada um, escolha abaixo.
                        </p>
                    )}
                </CardHeader>

                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label className="mb-2" htmlFor="valor">Quanto entra no mês (R$)</Label>
                        <Input id="valor" type="text" inputMode="numeric" placeholder="0,00" value={valor} aria-invalid={Boolean(errors.valor)} aria-describedby="valor-help valor-error" onChange={(e) => setValor(maskCurrency(e.target.value))} />
                        <p id="valor-help" className="mt-1 text-sm text-muted-foreground">Some salário, bicos e benefícios. Ex.: 1.518,00</p>
                        <FieldError id="valor-error" message={errors.valor} />
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="mes">Mês</Label>
                        <Input id="mes" type="month" value={mes} onChange={(e) => { setMes(e.target.value); if (!nomeMexido && e.target.value) setNome(monthLabel(e.target.value)) }} />
                        <p className="mt-1 text-sm text-muted-foreground">Usado para criar o mês seguinte sozinho, com as contas que se repetem.</p>
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="nome">Nome na lista</Label>
                        <Input id="nome" type="text" value={nome} aria-invalid={Boolean(errors.nome)} aria-describedby="nome-help nome-error" onChange={(e) => { setNome(e.target.value); setNomeMexido(true) }} />
                        <p id="nome-help" className="mt-1 text-sm text-muted-foreground">Ex.: Novembro 2026</p>
                        <FieldError id="nome-error" message={errors.nome} />
                    </div>

                    <div className="col-span-1 md:col-span-2 lg:col-span-3">

                        <div className="mb-4 mt-8">
                            <div className="flex items-center gap-2 mb-4">
                                <Switch checked={personalizado} onCheckedChange={setPersonalizado} />
                                <Label>Escolher os tipos de gasto e, se quiser, um limite para cada um</Label>
                            </div>
                        </div>

                        {personalizado && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 m-8 mx-0">
                                {categorias.map((cat, i) => (
                                    <div key={i} className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2">
                                            <Checkbox
                                                id={`cat-${i}`}
                                                checked={cat.selected}
                                                onCheckedChange={(checked) => {
                                                    const novasCategorias = categorias.map((c, ci) =>
                                                        ci === i ? { ...c, selected: checked } : c
                                                    )
                                                    setCategorias(novasCategorias)
                                                }}
                                            />
                                            <Label htmlFor={`cat-${i}`}>{cat.name}</Label>
                                        </div>
                                        {cat.selected && (
                                            <div className="relative">
                                                <Input
                                                    className="pr-8"
                                                    type="number"
                                                    value={cat.percent}
                                                    onChange={(e) => {
                                                        const novasCategorias = categorias.map((c, ci) =>
                                                            ci === i ? { ...c, percent: Math.max(0, parseInt(e.target.value, 10) || 0) } : c
                                                        )
                                                        setCategorias(novasCategorias)
                                                    }}
                                                />
                                                <span className="absolute right-3 top-2.5 text-sm text-muted-foreground">%</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {formError && (
                        <div className="col-span-1 md:col-span-2">
                            <Alert variant="destructive">
                                <AlertDescription>{formError}</AlertDescription>
                            </Alert>
                        </div>
                    )}

                    <div className="col-span-1 md:col-span-2 lg:col-span-3 flex gap-2 justify-end">
                        <Button variant="outline" onClick={onCancel}>Cancelar</Button>
                        <Button onClick={handleSalvar}>Salvar</Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    )
}

export default BudgetForm