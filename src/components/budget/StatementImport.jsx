import { useRef, useState } from 'react'
import { FileUp } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { formatCurrency } from '../../utils/formatters'
import { formatDate } from '../../utils/dates'
import { isAlreadyInBudget, parseBankStatement } from '../../utils/bankStatement'

// Importa gastos do CSV do extrato (Nubank, Inter...) para um orçamento.
// O usuário revisa a lista, desmarca o que não quer e escolhe a categoria.
function StatementImport({ budget, onImport, onCancel }) {
    const fileInput = useRef(null)
    const [rows, setRows] = useState(null)
    const [ignored, setIgnored] = useState(0)
    const [error, setError] = useState(null)
    const [categoryId, setCategoryId] = useState(budget.categories?.[0]?.id || '')

    async function handleFile(file) {
        setError(null)
        try {
            const { expenses, ignored: skipped } = parseBankStatement(await file.text())
            setRows(expenses.map((row, index) => {
                const duplicate = isAlreadyInBudget(row, budget)
                return { ...row, key: index, duplicate, selected: !duplicate }
            }))
            setIgnored(skipped)
        } catch (e) {
            setRows(null)
            setError(e.message)
        }
    }

    const selected = rows?.filter((row) => row.selected) ?? []
    const total = selected.reduce((acc, row) => acc + row.value, 0)

    return (
        <Card>
            <CardHeader>
                <CardTitle>Importar extrato do banco</CardTitle>
                <CardDescription>
                    No app do banco, exporte o extrato ou a fatura em CSV (Nubank e Inter têm essa opção) e escolha o arquivo aqui.
                    Nada sai do seu aparelho. Os gastos entram como "Pago", com a data do extrato.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={() => fileInput.current?.click()}>
                        <FileUp className="h-4 w-4" />
                        Escolher arquivo CSV
                    </Button>
                    <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept=".csv,text/csv"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0]
                            event.target.value = ''
                            if (file) handleFile(file)
                        }}
                    />
                </div>

                {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

                {rows && rows.length === 0 && (
                    <p className="text-sm text-muted-foreground">Nenhum gasto encontrado nesse arquivo.</p>
                )}

                {rows && rows.length > 0 && (
                    <>
                        <div className="max-w-xs">
                            <Label className="mb-2">Colocar na categoria</Label>
                            <Select value={categoryId} onValueChange={setCategoryId}>
                                <SelectTrigger aria-label="Categoria">
                                    <SelectValue placeholder="Escolha a categoria" />
                                </SelectTrigger>
                                <SelectContent>
                                    {budget.categories.map((category) => (
                                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            {rows.length} gasto{rows.length !== 1 ? 's' : ''} encontrado{rows.length !== 1 ? 's' : ''}
                            {ignored > 0 && ` · ${ignored} entrada${ignored !== 1 ? 's' : ''} de dinheiro ignorada${ignored !== 1 ? 's' : ''}`}.
                            {' '}Os que já estão no orçamento vêm desmarcados.
                        </p>

                        <ul className="max-h-96 divide-y overflow-y-auto rounded-md border">
                            {rows.map((row) => (
                                <li key={row.key} className="flex items-center gap-3 px-3 py-2 text-sm">
                                    <Checkbox
                                        checked={row.selected}
                                        aria-label={`Importar ${row.description}`}
                                        onCheckedChange={(value) => setRows((prev) => prev.map((item) => (
                                            item.key === row.key ? { ...item, selected: value === true } : item
                                        )))}
                                    />
                                    <span className="w-24 shrink-0 text-muted-foreground">{formatDate(row.date)}</span>
                                    <span className="flex-1 truncate">
                                        {row.description}
                                        {row.duplicate && <span className="ml-2 text-xs text-muted-foreground">(já lançado)</span>}
                                    </span>
                                    <span className="shrink-0 font-medium">{formatCurrency(row.value)}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            disabled={selected.length === 0 || !categoryId}
                            onClick={() => onImport(categoryId, selected.map(({ date, description, value }) => ({ date, description, value, status: 'pago' })))}
                        >
                            Importar {selected.length} gasto{selected.length !== 1 ? 's' : ''} ({formatCurrency(total)})
                        </Button>
                    </>
                )}
            </CardContent>
        </Card>
    )
}

export default StatementImport
