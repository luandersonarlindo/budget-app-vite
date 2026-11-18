// Leitura de extrato bancário em CSV (Nubank conta, Nubank cartão, Inter e parecidos).
// Procura a linha de cabeçalho com colunas de data, valor e descrição; o resto do arquivo
// (linhas de título, saldo, etc.) é ignorado. Simulação 2026-11-17, recomendação #8.

const DATE_COLUMNS = ['data', 'date', 'data lançamento', 'data lancamento', 'data da transação', 'data transacao']
const VALUE_COLUMNS = ['valor', 'amount', 'valor (r$)', 'valor r$']
const DESCRIPTION_COLUMNS = ['descrição', 'descricao', 'title', 'histórico', 'historico', 'estabelecimento', 'lançamento', 'lancamento']

function normalize(text) {
    return String(text ?? '').trim().replace(/^"|"$/g, '').trim().toLowerCase()
}

function splitLine(line, delimiter) {
    const cells = []
    let current = ''
    let quoted = false
    for (let i = 0; i < line.length; i += 1) {
        const char = line[i]
        if (char === '"') {
            if (quoted && line[i + 1] === '"') { current += '"'; i += 1 } else quoted = !quoted
        } else if (char === delimiter && !quoted) {
            cells.push(current)
            current = ''
        } else {
            current += char
        }
    }
    cells.push(current)
    return cells.map((cell) => cell.trim())
}

// '1.234,56' | '-1234.56' | 'R$ 12,00' | '(12,00)' -> número
export function parseAmount(text) {
    let value = String(text ?? '').replace(/R\$|\s/g, '')
    if (!value) return NaN
    let negative = false
    if (/^\(.*\)$/.test(value)) { negative = true; value = value.slice(1, -1) }
    if (value.startsWith('-')) { negative = true; value = value.slice(1) }
    if (value.includes(',')) value = value.replace(/\./g, '').replace(',', '.')
    const number = Number(value)
    return negative ? -number : number
}

// 'dd/mm/aaaa' | 'aaaa-mm-dd' -> 'aaaa-mm-dd'
export function parseStatementDate(text) {
    const value = normalize(text)
    let match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})/)
    if (match) return `${match[3]}-${match[2]}-${match[1]}`
    match = value.match(/^(\d{4})-(\d{2})-(\d{2})/)
    if (match) return `${match[1]}-${match[2]}-${match[3]}`
    return null
}

// Procura pelos nomes na ordem de preferência (ex.: 'descrição' antes de 'histórico').
function findColumn(header, names) {
    for (const name of names) {
        const index = header.findIndex((cell) => normalize(cell) === name)
        if (index >= 0) return index
    }
    return -1
}

// Retorna { expenses: [{ date, description, value }], ignored } ou lança Error com mensagem para o usuário.
// Regra de sinal: fatura de cartão -> compras (positivas) viram despesa, pagamentos são ignorados.
// Extrato de conta (tem valores negativos) -> só as saídas (negativas) viram despesa.
export function parseBankStatement(text) {
    const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim())

    for (let headerIndex = 0; headerIndex < Math.min(lines.length, 15); headerIndex += 1) {
        const delimiter = (lines[headerIndex].match(/;/g) || []).length > (lines[headerIndex].match(/,/g) || []).length ? ';' : ','
        const header = splitLine(lines[headerIndex], delimiter)
        const dateCol = findColumn(header, DATE_COLUMNS)
        const valueCol = findColumn(header, VALUE_COLUMNS)
        const descriptionCol = findColumn(header, DESCRIPTION_COLUMNS)
        if (dateCol < 0 || valueCol < 0 || descriptionCol < 0) continue

        // Inter traz "Histórico" (Pix enviado) e "Descrição" (Neoenergia): junta os dois.
        const historyCol = findColumn(header, ['histórico', 'historico'])
        const describe = (cells) => {
            const main = (cells[descriptionCol] || '').trim()
            const history = historyCol >= 0 && historyCol !== descriptionCol ? (cells[historyCol] || '').trim() : ''
            return history && main && history !== main ? `${history} - ${main}` : (main || history)
        }

        const rows = lines.slice(headerIndex + 1)
            .map((line) => splitLine(line, delimiter))
            .map((cells) => ({
                date: parseStatementDate(cells[dateCol]),
                description: describe(cells),
                value: parseAmount(cells[valueCol])
            }))
            .filter((row) => row.date && !Number.isNaN(row.value) && row.value !== 0)

        if (rows.length === 0) break

        // Fatura de cartão (Nubank: colunas title/amount) traz compras positivas e pagamentos negativos.
        const isCard = normalize(header[valueCol]) === 'amount' && normalize(header[descriptionCol]) === 'title'
        const isAccount = !isCard && rows.some((row) => row.value < 0)
        const expenses = rows
            .filter((row) => (isAccount ? row.value < 0 : row.value > 0))
            .map((row) => ({ ...row, value: Math.round(Math.abs(row.value) * 100) / 100 }))

        return { expenses, ignored: rows.length - expenses.length }
    }

    throw new Error('Não consegui ler esse arquivo. Use o CSV do extrato do banco (precisa ter colunas de data, descrição e valor).')
}

// Já existe uma despesa igual (mesma data, valor e descrição) no orçamento?
export function isAlreadyInBudget(row, budget) {
    const key = (description) => String(description || '').trim().toLowerCase()
    return (budget?.categories || []).some((category) => (category.expenses || []).some((expense) =>
        expense.date === row.date &&
        Math.abs((Number(expense.value) || 0) - row.value) < 0.005 &&
        key(expense.description) === key(row.description)
    ))
}
