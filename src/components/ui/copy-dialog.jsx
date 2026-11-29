import { useState } from 'react'
import FormDialog from '../patterns/FormDialog'
import { Label } from './label'
import { Input } from './input'
import { maskCurrency, parseUserValue } from '../../utils/formatters'

function CopyDialog({
    open,
    initialName = '',
    initialValue = '',
    title = 'Copiar período',
    description = 'Informe o nome para a cópia do período.',
    showValueField = false,
    valueLabel = 'Valor',
    valuePlaceholder = '0,00',
    onCancel,
    onConfirm
}) {
    const [name, setName] = useState(initialName)
    const [value, setValue] = useState(initialValue)

    // Ao abrir ou ao mudar os valores iniciais, recomeça o formulário (sem useEffect)
    const [prev, setPrev] = useState({ open, initialName, initialValue })
    if (prev.open !== open || prev.initialName !== initialName || prev.initialValue !== initialValue) {
        setPrev({ open, initialName, initialValue })
        setName(initialName || '')
        setValue(initialValue ?? '')
    }

    const submit = () => {
        if (!onConfirm) return
        if (showValueField) {
            onConfirm({ name, value: parseUserValue(value) })
            return
        }
        onConfirm(name)
    }

    return (
        <FormDialog open={open} title={title} description={description} submitLabel="Copiar" onSubmit={submit} onCancel={onCancel}>
            <div className="grid gap-2">
                <Label htmlFor="copy-name">Nome da cópia</Label>
                <Input id="copy-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome da cópia" />
            </div>

            {showValueField && (
                <div className="grid gap-2">
                    <Label htmlFor="copy-value">{valueLabel}</Label>
                    <Input
                        id="copy-value"
                        type="text"
                        inputMode="numeric"
                        value={value}
                        onChange={(e) => setValue(maskCurrency(e.target.value))}
                        placeholder={valuePlaceholder}
                    />
                </div>
            )}
        </FormDialog>
    )
}

export default CopyDialog
