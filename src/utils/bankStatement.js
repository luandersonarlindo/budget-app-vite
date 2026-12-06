// Leitura de extrato bancário em CSV (Nubank conta, Nubank cartão, Inter, BB, Itaú e parecidos),
// OFX (quase todo banco exporta) e planilha simples com data, descrição e valor (RF-21, RF-62).
// Procura a linha de cabeçalho com colunas de data, valor e descrição; o resto do arquivo
// (linhas de título, saldo, etc.) é ignorado. Simulação 2026-11-17, recomendação #8.

const DATE_COLUMNS = ['data', 'date', 'data lançamento', 'data lancamento', 'data da transação', 'data transacao', 'dia', 'quando']
const VALUE_COLUMNS = ['valor', 'amount', 'valor (r$)', 'valor r$', 'quanto', 'gasto', 'valor gasto']
const DESCRIPTION_COLUMNS = ['descrição', 'descricao', 'title', 'histórico', 'historico', 'estabelecimento', 'lançamento', 'lancamento', 'o que foi', 'detalhes', 'item']
// BB: "Tipo Lançamento" diz se foi entrada ou saída quando o valor vem sem sinal.
const TYPE_COLUMNS = ['tipo lançamento', 'tipo lancamento', 'tipo', 'd/c', 'débito/crédito', 'debito/credito']
// Linhas de saldo do BB e do Itaú não são lançamentos.
const BALANCE = /^(saldo|s a l d o|saldo anterior|saldo do dia|saldo final|sdo cta|saldo bloqueado)/i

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

// 'dd/mm/aaaa' | 'd/m/aa' | 'dd-mm-aaaa' | 'aaaa-mm-dd' -> 'aaaa-mm-dd'
export function parseStatementDate(text) {
    const value = normalize(text)
    let match = value.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/)
    if (match) {
        const year = match[3].length === 2 ? `20${match[3]}` : match[3]
        const [day, month] = [Number(match[1]), Number(match[2])]
        if (day < 1 || day > 31 || month < 1 || month > 12) return null
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    }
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
// OFX: blocos <STMTTRN> com <DTPOSTED>, <TRNAMT> e <MEMO>/<NAME>. Saída é negativa (conta e cartão).
export function parseOFX(text) {
    const blocks = String(text).split(/<STMTTRN>/i).slice(1)
    const tag = (block, name) => {
        const match = block.match(new RegExp(`<${name}>([^<\\r\\n]*)`, 'i'))
        return match ? match[1].trim() : ''
    }
    const rows = blocks.map((block) => {
        const posted = tag(block, 'DTPOSTED')
        return {
            date: /^\d{8}/.test(posted) ? `${posted.slice(0, 4)}-${posted.slice(4, 6)}-${posted.slice(6, 8)}` : null,
            description: tag(block, 'MEMO') || tag(block, 'NAME'),
            value: Number(tag(block, 'TRNAMT').replace(',', '.'))
        }
    }).filter((row) => row.date && Number.isFinite(row.value) && row.value !== 0)
    const expenses = rows.filter((row) => row.value < 0).map((row) => ({ ...row, value: Math.round(Math.abs(row.value) * 100) / 100 }))
    return { expenses, ignored: rows.length - expenses.length }
}

function guessDelimiter(line) {
    const counts = { ';': (line.match(/;/g) || []).length, ',': (line.match(/,/g) || []).length, '\t': (line.match(/\t/g) || []).length }
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
}

// Itaú e planilhas sem cabeçalho: "05/11/2026;PADARIA;-12,50" (data, descrição, valor).
function parseHeaderless(lines) {
    const delimiter = guessDelimiter(lines[0])
    const rows = lines.map((line) => splitLine(line, delimiter)).map((cells) => {
        const dateIndex = cells.findIndex((cell) => parseStatementDate(cell))
        if (dateIndex < 0) return null
        let valueIndex = -1
        for (let i = cells.length - 1; i > dateIndex; i -= 1) {
            if (/\d/.test(cells[i]) && !Number.isNaN(parseAmount(cells[i])) && !parseStatementDate(cells[i])) { valueIndex = i; break }
        }
        if (valueIndex < 0) return null
        const description = cells.slice(dateIndex + 1, valueIndex).filter((cell) => cell && Number.isNaN(parseAmount(cell))).join(' ').trim()
        return { date: parseStatementDate(cells[dateIndex]), description, value: parseAmount(cells[valueIndex]) }
    }).filter((row) => row && row.description && row.value !== 0 && !BALANCE.test(row.description))
    return rows
}

function bySign(rows) {
    const isAccount = rows.some((row) => row.value < 0)
    const expenses = rows
        .filter((row) => (isAccount ? row.value < 0 : row.value > 0))
        .map((row) => ({ ...row, value: Math.round(Math.abs(row.value) * 100) / 100 }))
    return { expenses, ignored: rows.length - expenses.length }
}

export function parseBankStatement(text) {
    const raw = String(text).replace(/^\uFEFF/, '')
    if (/<OFX>|<STMTTRN>/i.test(raw)) {
        const result = parseOFX(raw)
        if (result.expenses.length + result.ignored > 0) return result
    }
    const lines = raw.split(/\r?\n/).filter((line) => line.trim())

    for (let headerIndex = 0; headerIndex < Math.min(lines.length, 15); headerIndex += 1) {
        const delimiter = guessDelimiter(lines[headerIndex])
        const header = splitLine(lines[headerIndex], delimiter)
        const dateCol = findColumn(header, DATE_COLUMNS)
        const valueCol = findColumn(header, VALUE_COLUMNS)
        const descriptionCol = findColumn(header, DESCRIPTION_COLUMNS)
        if (dateCol < 0 || valueCol < 0 || descriptionCol < 0) continue

        // Inter traz "Histórico" (Pix enviado) e "Descrição" (Neoenergia): junta os dois.
        const historyCol = findColumn(header, ['histórico', 'historico'])
        // BB traz "Lançamento" (Pix - Enviado) e "Detalhes" (o nome da loja): junta também.
        const detailsCol = findColumn(header, ['detalhes'])
        const describe = (cells) => {
            const main = (cells[descriptionCol] || '').trim()
            const history = historyCol >= 0 && historyCol !== descriptionCol ? (cells[historyCol] || '').trim() : ''
            const details = detailsCol >= 0 && detailsCol !== descriptionCol ? (cells[detailsCol] || '').trim() : ''
            return [...new Set([history, main, details].filter(Boolean))].join(' - ')
        }

        const typeCol = findColumn(header, TYPE_COLUMNS)
        const signed = (cells) => {
            const value = parseAmount(cells[valueCol])
            const type = typeCol >= 0 ? normalize(cells[typeCol]) : ''
            if (/^(saída|saida|débito|debito|d)$/.test(type)) return -Math.abs(value)
            if (/^(entrada|crédito|credito|c)$/.test(type)) return Math.abs(value)
            return value
        }
        const rows = lines.slice(headerIndex + 1)
            .map((line) => splitLine(line, delimiter))
            .map((cells) => ({
                date: parseStatementDate(cells[dateCol]),
                description: describe(cells),
                value: signed(cells)
            }))
            .filter((row) => row.date && !Number.isNaN(row.value) && row.value !== 0 && !BALANCE.test(row.description))

        if (rows.length === 0) break

        // Fatura de cartão (Nubank: colunas title/amount) traz compras positivas e pagamentos negativos.
        const isCard = normalize(header[valueCol]) === 'amount' && normalize(header[descriptionCol]) === 'title'
        const isAccount = !isCard && rows.some((row) => row.value < 0)
        const expenses = rows
            .filter((row) => (isAccount ? row.value < 0 : row.value > 0))
            .map((row) => ({ ...row, value: Math.round(Math.abs(row.value) * 100) / 100 }))

        return { expenses, ignored: rows.length - expenses.length }
    }

    const headerless = parseHeaderless(lines)
    if (headerless.length > 0) return bySign(headerless)

    throw new Error('Não consegui ler esse arquivo. Use o extrato em CSV ou OFX, ou uma planilha salva como CSV com as colunas data, descrição e valor.')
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
