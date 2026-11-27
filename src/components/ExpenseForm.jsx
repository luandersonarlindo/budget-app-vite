import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { maskCurrency, parseUserValue } from '../utils/formatters';
import { todayISO } from '../utils/dates';
import FieldError from './ui/field-error';

function ExpenseForm({ budget, expenseToEdit, onSave, onCancel }) {
    const [categoryId, setCategoryId] = useState(expenseToEdit?.categoryId || budget?.categories?.[0]?.id || '')
    const [descricao, setDescricao] = useState(expenseToEdit ? expenseToEdit.description : '')
    const [valor, setValor] = useState(expenseToEdit ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(expenseToEdit.value) : '0,00')
    const [data, setData] = useState(expenseToEdit?.date || todayISO())
    const [fixa, setFixa] = useState(Boolean(expenseToEdit?.recurring))
    const [errors, setErrors] = useState({})

    function handleSalvar() {
        const nextErrors = {}
        if (descricao.trim() === '') nextErrors.descricao = 'Escreva o que foi. Ex.: Mercado'
        if (valor === '' || !(parseUserValue(valor) > 0)) nextErrors.valor = 'Escreva o valor. Ex.: 52,30'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        onSave({
            categoryId,
            expense: {
                description: descricao,
                value: parseUserValue(valor),
                date: data || null,
                recurring: fixa,
                status: expenseToEdit?.status || 'pendente'
            }
        })

        setDescricao('')
        setValor('')
    }

    return (
        <div>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <CardTitle>{expenseToEdit ? 'Editar gasto' : 'Adicionar gasto'}</CardTitle>
                    </div>
                </CardHeader>


                <CardContent className="flex flex-col gap-4">
                    <div>
                        <Label className="mb-2" htmlFor="categoria">Tipo de gasto</Label>
                        <Select
                            value={categoryId}
                            onValueChange={(value) => setCategoryId(value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma categoria" />
                            </SelectTrigger>
                            <SelectContent>
                                {budget.categories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label className="mb-2" htmlFor="descricao">O que foi</Label>
                        <Input id="descricao" type="text" value={descricao} aria-invalid={Boolean(errors.descricao)} aria-describedby="descricao-help descricao-error" onChange={(e) => setDescricao(e.target.value)} />
                        <p id="descricao-help" className="mt-1 text-sm text-muted-foreground">Ex.: Aluguel, Mercado, Luz</p>
                        <FieldError id="descricao-error" message={errors.descricao} />
                    </div>
                    <div>
                        <Label className="mb-2" htmlFor="valor">Valor (R$)</Label>
                        <Input id="valor" type="text" inputMode="numeric" value={valor} aria-invalid={Boolean(errors.valor)} aria-describedby="valor-help valor-error" onChange={(e) => setValor(maskCurrency(e.target.value))} />
                        <p id="valor-help" className="mt-1 text-sm text-muted-foreground">Ex.: 52,30</p>
                        <FieldError id="valor-error" message={errors.valor} />
                    </div>
                    <div>
                        <Label className="mb-2" htmlFor="data">Data (ou vencimento)</Label>
                        <Input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} />
                    </div>
                    <div className="flex items-start gap-2">
                        <Checkbox id="fixa" checked={fixa} onCheckedChange={(value) => setFixa(value === true)} />
                        <div className="grid gap-1">
                            <Label htmlFor="fixa">Conta fixa (repete todo mês)</Label>
                            <p className="text-xs text-muted-foreground">
                                Aluguel, internet, parcela… Ela vem sozinha para o mês seguinte.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button variant={'default'} onClick={handleSalvar}>Salvar</Button>
                        <Button variant={'destructive'} onClick={onCancel}>Cancelar</Button>
                    </div>
                </CardContent>
            </Card>
        </div >
    )
}

export default ExpenseForm