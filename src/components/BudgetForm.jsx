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
    const CATEGORIAS_PADRAO_IDS = ['essenciais', 'financeiras', 'estilo']

    function handleSalvar() {
        const nextErrors = {}
        if (nome.trim() === '') nextErrors.nome = 'Escreva o nome do mês. Ex.: Novembro 2026'
        if (valor === '' || !(parseUserValue(valor) > 0)) nextErrors.valor = 'Escreva quanto dinheiro entra no mês. Ex.: 1.518,00'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        if (personalizado) {
            const soma = categorias
                .filter(cat => cat.selected)
                .reduce((acc, cat) => acc + cat.percent, 0)
            if (soma !== 100) {
                setFormError('A soma dos percentuais deve ser 100%')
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
                        .filter(cat => CATEGORIAS_PADRAO_IDS.includes(cat.id))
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
                            Os gastos são divididos em Essencial (50%), Reserva (20%) e Lazer (30%). É só uma sugestão: você pode mudar abaixo.
                        </p>
                    )}
                </CardHeader>

                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label className="mb-2" htmlFor="nome">Nome do mês</Label>
                        <Input id="nome" type="text" value={nome} aria-invalid={Boolean(errors.nome)} aria-describedby="nome-help nome-error" onChange={(e) => setNome(e.target.value)} />
                        <p id="nome-help" className="mt-1 text-sm text-muted-foreground">Ex.: Novembro 2026</p>
                        <FieldError id="nome-error" message={errors.nome} />
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="valor">Quanto entra no mês (R$)</Label>
                        <Input id="valor" type="text" inputMode="numeric" placeholder="0,00" value={valor} aria-invalid={Boolean(errors.valor)} aria-describedby="valor-help valor-error" onChange={(e) => setValor(maskCurrency(e.target.value))} />
                        <p id="valor-help" className="mt-1 text-sm text-muted-foreground">Some salário, bicos e benefícios. Ex.: 1.518,00</p>
                        <FieldError id="valor-error" message={errors.valor} />
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="mes">Mês</Label>
                        <Input id="mes" type="month" value={mes} onChange={(e) => setMes(e.target.value)} />
                        <p className="mt-1 text-sm text-muted-foreground">Usado para criar o mês seguinte sozinho, com as contas fixas.</p>
                    </div>

                    <div className="col-span-1 md:col-span-2 lg:col-span-3">

                        <div className="mb-4 mt-8">
                            <div className="flex items-center gap-2 mb-4">
                                <Switch checked={personalizado} onCheckedChange={setPersonalizado} />
                                <Label>Escolher os tipos de gasto e as porcentagens</Label>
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
                                                            ci === i ? { ...c, percent: parseInt(e.target.value) } : c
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