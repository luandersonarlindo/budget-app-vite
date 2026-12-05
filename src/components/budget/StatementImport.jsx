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

// RF-21: como tirar o arquivo em cada banco. Os caminhos mudam com as versões dos apps:
// o texto fala do jeito geral e aponta o formato que funciona.
const BANKS = [
    { id: 'nubank', name: 'Nubank', how: 'Conta: no app, toque em "Extrato" (ou no ícone de busca da conta), depois em "Exportar" e escolha CSV. Cartão: "Faturas", escolha a fatura e "Exportar fatura" em CSV. O arquivo chega por e-mail.' },
    { id: 'inter', name: 'Inter', how: 'No app, "Extrato", depois o ícone de compartilhar ou "Exportar extrato", escolha o período e o formato CSV.' },
    { id: 'bb', name: 'Banco do Brasil', how: 'No site do BB (computador), "Conta corrente", "Extrato", escolha o mês e clique em "Salvar em CSV" ou "Exportar". No app, o extrato sai em PDF, que não serve: use o site.' },
    { id: 'itau', name: 'Itaú', how: 'No site do Itaú (computador), "Extrato", escolha o período e "Salvar em" OFX ou TXT/CSV. Os dois servem aqui.' },
    { id: 'outro', name: 'Outro banco (Caixa, Bradesco, Santander...)', how: 'Procure no site do banco "Exportar extrato" ou "Salvar extrato" e escolha OFX (o mais comum) ou CSV. PDF não serve.' },
    { id: 'planilha', name: 'Minha planilha (Excel ou Google Planilhas)', how: 'Deixe três colunas com os títulos data, descrição e valor (uma linha por gasto). No Excel: "Salvar como" e escolha "CSV". No Google Planilhas: "Arquivo", "Fazer download", "CSV".' }
]

// Importa gastos do CSV do extrato (Nubank, Inter...) para um orçamento.
// O usuário revisa a lista, desmarca o que não quer e escolhe a categoria.
function StatementImport({ budget, onImport, onCancel }) {
    const fileInput = useRef(null)
    const [rows, setRows] = useState(null)
    const [ignored, setIgnored] = useState(0)
    const [error, setError] = useState(null)
    const [categoryId, setCategoryId] = useState(budget.categories?.[0]?.id || '')
    const [bank, setBank] = useState('')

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
                <CardTitle>Trazer o extrato ou uma planilha</CardTitle>
                <CardDescription>
                    Escolha o arquivo do extrato (CSV ou OFX) ou a sua planilha. Nada sai do seu aparelho.
                    Os gastos entram como "Pago", com a data do arquivo, e você confere antes.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="import-bank">Como tirar o arquivo no seu banco</Label>
                    <Select value={bank} onValueChange={setBank}>
                        <SelectTrigger id="import-bank" className="w-full sm:w-80"><SelectValue placeholder="Escolha o banco" /></SelectTrigger>
                        <SelectContent>
                            {BANKS.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    {bank && <p className="rounded-md border bg-muted/30 p-3 text-sm">{BANKS.find((item) => item.id === bank).how}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={() => fileInput.current?.click()}>
                        <FileUp className="h-4 w-4" />
                        Escolher o arquivo
                    </Button>
                    <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept=".csv,.ofx,.txt,text/csv,text/plain,application/x-ofx"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0]
                            event.target.value = ''
                            if (file) handleFile(file)
                        }}
                    />
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                {rows && rows.length === 0 && (
                    <p className="text-sm text-muted-foreground">Nenhum gasto encontrado nesse arquivo.</p>
                )}

                {rows && rows.length > 0 && (
                    <>
                        <div className="max-w-xs">
                            <Label className="mb-2">Colocar na categoria</Label>
                            <Select value={categoryId} onValueChange={setCategoryId}>
                                <SelectTrigger aria-label="Tipo de gasto">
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
                            {' '}Os que já estão no mês vêm desmarcados.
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
