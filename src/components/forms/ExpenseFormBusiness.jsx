import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { maskCurrency, parseUserValue } from '../../utils/formatters'
import { todayISO } from '../../utils/dates'
import FieldError from '../ui/field-error';
import { Checkbox } from '../ui/checkbox'

export default function ExpenseFormBusiness({ expense, tags = [], onSave, onCancel }) {
    const [description, setDescription] = useState(() => expense?.description || '')
    const [valueStr, setValueStr] = useState(() => (Number(expense?.value) > 0 ? maskCurrency(Number(expense.value).toFixed(2)) : ''))
    const [date, setDate] = useState(() => expense?.date || todayISO())
    const [errors, setErrors] = useState({})
    const [tag, setTag] = useState(() => expense?.tag || '')
    const [withdrawal, setWithdrawal] = useState(() => expense?.kind === 'retirada')

    return (
        <Card className="max-w-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <CardTitle>{expense ? 'Editar gasto' : 'Adicionar gasto'}</CardTitle>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">

                <div>
                    <Label className="mb-2" htmlFor="expenseDescription">O que foi</Label>
                    <Input
                        id="expenseDescription"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <p className="mt-1 text-sm text-muted-foreground">Ex.: Ingredientes, Gás, Embalagem</p>
                    <FieldError message={errors.description} />
                </div>
                <div>
                    <Label className="mb-2" htmlFor="expenseValue">Valor (R$)</Label>
                    <Input
                        id="expenseValue"
                        type="text"
                        inputMode="numeric"
                        value={valueStr}
                        placeholder="0,00"
                        onChange={(e) => setValueStr(maskCurrency(e.target.value))}
                    />
                    <FieldError message={errors.value} />
                </div>

                <div>
                    <Label className="mb-2" htmlFor="expenseDate">Data</Label>
                    <Input
                        id="expenseDate"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div>
                    <Label className="mb-2" htmlFor="expenseTag">Para qual produto (opcional)</Label>
                    <Input id="expenseTag" list="expense-tags" value={tag} onChange={(e) => setTag(e.target.value)} />
                    <datalist id="expense-tags">
                        {tags.map((item) => <option key={item} value={item} />)}
                    </datalist>
                    <p className="mt-1 text-sm text-muted-foreground">Entra no custo desse produto. Ex.: embalagem da Marmita</p>
                </div>

                {/* RF-59: dinheiro que foi para casa não é gasto do negócio. */}
                <div className="flex items-start gap-2 rounded-md border p-3">
                    <Checkbox id="expenseWithdrawal" checked={withdrawal} onCheckedChange={(value) => setWithdrawal(value === true)} />
                    <div className="grid gap-1">
                        <Label htmlFor="expenseWithdrawal">Retirei para casa (não é gasto do negócio)</Label>
                        <span className="text-xs text-muted-foreground">Sai do caixa, mas não diminui o lucro. Aparece à parte, em "Detalhes do lucro".</span>
                    </div>
                </div>

                <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={() => {
                            const val = parseUserValue(valueStr)
                            const nextErrors = {}
                            if (!description.trim()) nextErrors.description = 'Escreva o que foi. Ex.: Ingredientes, Gás, Embalagem'
                            if (Number.isNaN(val) || !(val > 0)) nextErrors.value = 'Escreva o valor. Ex.: 52,30'
                            setErrors(nextErrors)
                            if (Object.keys(nextErrors).length > 0) return
                            onSave({ description: description.trim(), value: Number.isNaN(val) ? 0 : val, date: date || null, tag: withdrawal ? '' : tag.trim(), kind: withdrawal ? 'retirada' : (expense?.kind === 'retirada' ? null : expense?.kind ?? null) })
                        }}
                    >
                        Salvar
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
