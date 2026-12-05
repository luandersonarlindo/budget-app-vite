// Registro que sirva de prova (RF-51, S9: pensão e sociedade): quem lançou, o quê e quando.
// Sai em planilha (CSV, abre no Excel) ou em PDF pelo "Imprimir > Salvar como PDF" do celular.
const csvCell = (value) => {
    const text = String(value ?? '')
    return /[";\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function toCSV(rows) {
    // Ponto e vírgula e BOM: o Excel em português abre direto, com acentos.
    return `\uFEFF${rows.map((row) => row.map(csvCell).join(';')).join('\r\n')}\r\n`
}

const when = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

export function historyRows(items) {
    return [['data e hora (servidor)', 'quem', 'o que fez'], ...[...items].reverse().map((item) => [when(item.at), item.who, item.text])]
}

const money = (value) => Number(value || 0).toFixed(2).replace('.', ',')

export function homeRows(entries, userId) {
    const sorted = [...(entries || [])].sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')))
    return [['data', 'mês', 'tipo', 'o que foi', 'valor (R$)', 'quem lançou'], ...sorted.map((entry) => [
        entry.date ? entry.date.split('-').reverse().join('/') : '', entry.month, entry.type, entry.description, money(entry.value), entry.by === userId ? 'você' : entry.byName
    ])]
}

export function proofFooter(now = new Date()) {
    return `Gerado pelo Budget App em ${when(now.toISOString())}. Cada linha foi gravada no servidor na hora em que aconteceu, e ninguém consegue mudar nem apagar uma linha.`
}
