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
import { formatCurrency } from '../utils/formatters';
import { normalizeInstallment, remainingAfter } from '../utils/installments';

// shareWith: { spaceId, names } quando a casa é dividida (passo 8). "Só meu" é o padrão (RF-44, S2-9).
function ExpenseForm({ budget, expenseToEdit, onSave, onCancel, shareWith = null }) {
    const [categoryId, setCategoryId] = useState(expenseToEdit?.categoryId || budget?.categories?.[0]?.id || '')
    const [descricao, setDescricao] = useState(expenseToEdit ? expenseToEdit.description : '')
    const [valor, setValor] = useState(expenseToEdit ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(expenseToEdit.value) : '')
    const [data, setData] = useState(expenseToEdit?.date || todayISO())
    const [fixa, setFixa] = useState(Boolean(expenseToEdit?.recurring))
    const [parcelada, setParcelada] = useState(Boolean(normalizeInstallment(expenseToEdit?.installment)))
    const [parcela, setParcela] = useState(String(expenseToEdit?.installment?.number || '1'))
    const [totalParcelas, setTotalParcelas] = useState(String(expenseToEdit?.installment?.total || ''))
    const [errors, setErrors] = useState({})
    const [shared, setShared] = useState(Boolean(shareWith && expenseToEdit?.shared === shareWith.spaceId))

    function handleSalvar() {
        const nextErrors = {}
        if (descricao.trim() === '') nextErrors.descricao = 'Falta dizer o que foi.'
        if (valor === '' || !(parseUserValue(valor) > 0)) nextErrors.valor = 'Falta o valor.'
        const installment = parcelada ? normalizeInstallment({ number: parcela, total: totalParcelas }) : null
        if (parcelada && !installment) nextErrors.parcela = 'Falta dizer qual parcela é esta e quantas são ao todo.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        onSave({
            categoryId,
            expense: {
                description: descricao,
                value: parseUserValue(valor),
                date: data || null,
                recurring: fixa && !installment,
                installment,
                status: expenseToEdit?.status || 'pendente',
                shared: shareWith && shared ? shareWith.spaceId : null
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
                        <CardTitle>{expenseToEdit ? 'Editar gasto' : 'Anotar gasto'}</CardTitle>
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
                        <Input id="valor" type="text" inputMode="numeric" placeholder="0,00" value={valor} aria-invalid={Boolean(errors.valor)} aria-describedby="valor-help valor-error" onChange={(e) => setValor(maskCurrency(e.target.value))} />
                        <p id="valor-help" className="mt-1 text-sm text-muted-foreground">Ex.: 52,30</p>
                        <FieldError id="valor-error" message={errors.valor} />
                    </div>
                    <div>
                        <Label className="mb-2" htmlFor="data">Quando foi (ou quando vence)</Label>
                        <Input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} />
                    </div>
                    {shareWith && (
                        <div>
                            <Label className="mb-2" htmlFor="quem-ve">Quem vê</Label>
                            <Select value={shared ? 'dividido' : 'so-meu'} onValueChange={(value) => setShared(value === 'dividido')}>
                                <SelectTrigger id="quem-ve">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="so-meu">Só eu</SelectItem>
                                    <SelectItem value="dividido">Dividido com {shareWith.names}</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {shared ? `${shareWith.names} vai ver este gasto.` : `${shareWith.names} não vê este gasto.`}
                            </p>
                        </div>
                    )}
                    <div className="flex items-start gap-2">
                        <Checkbox id="fixa" checked={fixa} onCheckedChange={(value) => { setFixa(value === true); if (value === true) setParcelada(false) }} />
                        <div className="grid gap-1">
                            <Label htmlFor="fixa" className="min-h-6 py-0.5">Repete todo mês</Label>
                            <p className="text-sm text-muted-foreground">
                                Aluguel, internet, luz… Volta sozinha no mês seguinte.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <Checkbox id="parcelada" checked={parcelada} onCheckedChange={(value) => { setParcelada(value === true); if (value === true) setFixa(false) }} />
                        <div className="grid gap-1">
                            <Label htmlFor="parcelada" className="min-h-6 py-0.5">Compra parcelada</Label>
                            <p className="text-sm text-muted-foreground">
                                Escreva o valor de uma parcela. As outras vêm sozinhas nos meses seguintes.
                            </p>
                        </div>
                    </div>
                    {parcelada && (
                        <div>
                            <div className="flex items-end gap-2">
                                <div>
                                    <Label className="mb-2" htmlFor="parcela">Esta é a nº</Label>
                                    <Input id="parcela" className="w-20" inputMode="numeric" value={parcela} onChange={(e) => setParcela(e.target.value.replace(/\D/g, ''))} />
                                </div>
                                <span className="pb-2">de</span>
                                <div>
                                    <Label className="mb-2" htmlFor="total-parcelas">Total de parcelas</Label>
                                    <Input id="total-parcelas" className="w-20" inputMode="numeric" placeholder="12" value={totalParcelas} onChange={(e) => setTotalParcelas(e.target.value.replace(/\D/g, ''))} />
                                </div>
                            </div>
                            {normalizeInstallment({ number: parcela, total: totalParcelas }) && parseUserValue(valor) > 0 && (
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Depois desta, ainda faltam {formatCurrency(remainingAfter({ value: parseUserValue(valor), installment: { number: parcela, total: totalParcelas } }))}.
                                </p>
                            )}
                            <FieldError message={errors.parcela} />
                        </div>
                    )}

                    {/* Rodada 2 de UX/UI: os botões ficam presos no pé da janela; com o erro, a letra Maior ou o teclado, só os campos rolam. */}
                    <div className="sticky bottom-0 -mx-6 -mb-5 flex flex-wrap justify-end gap-2 border-t bg-background px-6 py-3">
                        <Button variant="outline" onClick={onCancel}>Cancelar</Button>
                        <Button variant={'default'} onClick={handleSalvar}>Salvar</Button>
                    </div>
                </CardContent>
            </Card>
        </div >
    )
}

export default ExpenseForm