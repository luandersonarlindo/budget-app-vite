import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { maskCurrency, parseUserValue } from '../../utils/formatters'
import { todayISO } from '../../utils/dates'
import { Checkbox } from '../ui/checkbox'
import FieldError from '../ui/field-error';

export default function IncomeForm({ income, tags = [], onSave, onCancel, askKind = false }) {
    const [description, setDescription] = useState(() => income?.description || '')
    const [valueStr, setValueStr] = useState(() => (Number(income?.value) > 0 ? maskCurrency(Number(income.value).toFixed(2)) : ''))
    const [date, setDate] = useState(() => income?.date || todayISO())
    const [errors, setErrors] = useState({})
    const [fiado, setFiado] = useState(() => income?.status === 'a_receber')
    const [customer, setCustomer] = useState(() => income?.customer || '')
    const [phone, setPhone] = useState(() => income?.phone || '')
    const [signalStr, setSignalStr] = useState('')
    const [kind, setKind] = useState(() => income?.kind || '')
    const hasPayments = (income?.payments || []).length > 0
    const [tag, setTag] = useState(() => income?.tag || '')
    const [costStr, setCostStr] = useState(() => (Number(income?.cost) > 0 ? maskCurrency(Number(income.cost).toFixed(2)) : ''))

    return (
        <Card className="max-w-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <CardTitle>{income ? 'Editar Receita' : 'Nova Receita'}</CardTitle>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">

                <div>
                    <Label className="mb-2" htmlFor="incomeDescription">O que foi</Label>
                    <Input
                        id="incomeDescription"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <p className="mt-1 text-sm text-muted-foreground">Ex.: Venda de bolo, Corte de cabelo</p>
                    <FieldError message={errors.description} />
                </div>
                <div>
                    <Label className="mb-2" htmlFor="incomeValue">Valor (R$)</Label>
                    <Input
                        id="incomeValue"
                        type="text"
                        inputMode="numeric"
                        value={valueStr}
                        placeholder="0,00"
                        onChange={(e) => setValueStr(maskCurrency(e.target.value))}
                    />
                    <FieldError message={errors.value} />
                </div>

                <div>
                    <Label className="mb-2" htmlFor="incomeDate">Data</Label>
                    <Input
                        id="incomeDate"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <Label className="mb-2" htmlFor="incomeTag">Produto (opcional)</Label>
                        <Input id="incomeTag" list="income-tags" value={tag} onChange={(e) => setTag(e.target.value)} />
                        <datalist id="income-tags">
                            {tags.map((item) => <option key={item} value={item} />)}
                        </datalist>
                        <p className="mt-1 text-sm text-muted-foreground">Junta as vendas do mesmo produto. Ex.: Marmita</p>
                    </div>
                    <div>
                        <Label className="mb-2" htmlFor="incomeCost">Quanto custou fazer (R$, opcional)</Label>
                        <Input id="incomeCost" inputMode="numeric" placeholder="0,00" value={costStr} onChange={(e) => setCostStr(maskCurrency(e.target.value))} />
                        <p className="mt-1 text-sm text-muted-foreground">Para ver o lucro de cada produto.</p>
                    </div>
                </div>

                <div className="flex items-start gap-2">
                    <Checkbox id="incomeFiado" checked={fiado} onCheckedChange={(value) => setFiado(value === true)} />
                    <div className="grid gap-1">
                        <Label htmlFor="incomeFiado">Ainda não recebi (fiado)</Label>
                        <p className="text-xs text-muted-foreground">
                            Fica na lista "Quem me deve" até você marcar como recebido.
                        </p>
                    </div>
                </div>

                {/* RF-25: com comércio e serviço, a declaração anual pede cada um separado. */}
                {askKind && (
                    <div role="radiogroup" aria-label="Tipo da venda" className="flex flex-wrap gap-2">
                        {[{ id: 'comercio', label: 'Comércio (produto)' }, { id: 'servico', label: 'Serviço' }].map((item) => (
                            <Button key={item.id} type="button" size="sm" role="radio" aria-checked={kind === item.id} variant={kind === item.id ? 'default' : 'outline'} onClick={() => setKind(item.id)}>
                                {item.label}
                            </Button>
                        ))}
                    </div>
                )}

                {fiado && (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <Label className="mb-2" htmlFor="incomeCustomer">Nome do cliente</Label>
                            <Input id="incomeCustomer" type="text" value={customer} onChange={(e) => setCustomer(e.target.value)} />
                        </div>
                        <div>
                            <Label className="mb-2" htmlFor="incomePhone">WhatsApp do cliente (opcional)</Label>
                            <Input
                                id="incomePhone"
                                type="tel"
                                inputMode="tel"
                                placeholder="(81) 99999-9999"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                        {/* RF-61: encomenda com sinal = fiado com a primeira parte já recebida. */}
                        {!hasPayments && (
                            <div>
                                <Label className="mb-2" htmlFor="incomeSignal">Já recebeu uma parte? (sinal, opcional)</Label>
                                <Input id="incomeSignal" inputMode="numeric" placeholder="0,00" value={signalStr} onChange={(e) => setSignalStr(maskCurrency(e.target.value))} />
                            </div>
                        )}
                    </div>
                )}

                <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={() => {
                            const val = parseUserValue(valueStr)
                            const nextErrors = {}
                            if (!description.trim()) nextErrors.description = 'Escreva o que foi. Ex.: Venda de bolo, Corte de cabelo'
                            if (Number.isNaN(val) || !(val > 0)) nextErrors.value = 'Escreva o valor. Ex.: 52,30'
                            const signal = fiado && !hasPayments ? parseUserValue(signalStr) || 0 : 0
                            if (signal >= val) nextErrors.value = 'O sinal é igual ou maior que o valor: então já recebeu tudo. Desmarque "fiado".'
                            setErrors(nextErrors)
                            if (Object.keys(nextErrors).length > 0) return
                            onSave({
                                description: description.trim(),
                                value: Number.isNaN(val) ? 0 : val,
                                date: date || null,
                                status: fiado ? 'a_receber' : 'recebido',
                                customer: fiado ? customer.trim() : '',
                                phone: fiado ? phone.trim() : '',
                                tag: tag.trim(),
                                cost: parseUserValue(costStr) > 0 ? parseUserValue(costStr) : 0,
                                ...(kind ? { kind } : {}),
                                ...(signal > 0 ? { payments: [{ date: date || todayISO(), value: Math.round(signal * 100) / 100 }] } : {})
                            })
                        }}
                    >
                        Salvar
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
