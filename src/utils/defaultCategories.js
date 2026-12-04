// Tipos de gasto que vêm prontos (RF-09, série 2: os tipos 50/20/30 "não diziam nada" para 14 de 16).
// Sem limite por padrão (defaultPercent 0): quem quiser põe um limite em % ao criar ou editar o mês.
// Meses já criados continuam com os tipos que tinham.
export const DEFAULT_CATEGORIES = [
    { id: 'casa', name: 'Contas da casa', description: 'Aluguel, luz, água, gás, internet, celular', isDefault: true, defaultPercent: 0 },
    { id: 'mercado', name: 'Mercado e comida', description: 'Mercado, feira, padaria, açougue, lanche', isDefault: true, defaultPercent: 0 },
    { id: 'transporte', name: 'Transporte', description: 'Ônibus, gasolina, moto, Uber', isDefault: true, defaultPercent: 0 },
    { id: 'dividas', name: 'Dívidas e parcelas', description: 'Cartão, carnê, empréstimo, parcelas', isDefault: true, defaultPercent: 0 },
    { id: 'lazer', name: 'Lazer', description: 'Passeios, delivery, festas e extras', isDefault: true, defaultPercent: 0 },
    { id: 'guardar', name: 'Guardar', description: 'Dinheiro guardado para emergência ou para um objetivo', isDefault: true, defaultPercent: 0 }
]

// Os três tipos de antes (regra 50/20/30). Continuam valendo em quem já usa o app.
const OLD_DEFAULTS = {
    essenciais: { name: 'Essencial', description: 'Contas da casa: aluguel, luz, água, mercado, transporte' },
    financeiras: { name: 'Reserva', description: 'Dinheiro guardado para emergências ou objetivos' },
    estilo: { name: 'Lazer', description: 'Passeios, delivery, hobbies e extras' }
}

// Nomes usados antes de 2026-11. Só são trocados se o usuário não tiver renomeado a categoria.
const LEGACY_NAMES = {
    essenciais: 'Gastos Essenciais',
    financeiras: 'Prioridades Financeiras',
    estilo: 'Estilo de Vida'
}

export function renameLegacyCategory(category) {
    if (!category || LEGACY_NAMES[category.id] !== category.name) return category
    return { ...category, ...OLD_DEFAULTS[category.id] }
}

// Palpite do tipo pela palavra do lançamento rápido ("pão 8,50" → Mercado e comida).
// Vale para os tipos prontos (novos e antigos); sem palpite, fica o tipo escolhido na tela.
// "carne" fica de fora: sem acento, é carne (mercado) e carnê (dívida).
const WORDS = {
    casa: ['aluguel', 'luz', 'energia', 'agua', 'gas', 'botijao', 'internet', 'celular', 'condominio', 'iptu', 'telefone', 'net'],
    mercado: ['mercado', 'supermercado', 'feira', 'padaria', 'pao', 'acougue', 'frango', 'leite', 'cafe', 'arroz', 'feijao', 'verdura', 'fruta', 'lanche', 'comida', 'almoco', 'janta'],
    transporte: ['onibus', 'passagem', 'gasolina', 'combustivel', 'alcool', 'moto', 'uber', '99', 'taxi', 'metro', 'oficina', 'pneu', 'estacionamento'],
    dividas: ['cartao', 'fatura', 'emprestimo', 'parcela', 'prestacao', 'consignado', 'divida', 'boleto'],
    lazer: ['cinema', 'festa', 'bar', 'cerveja', 'delivery', 'ifood', 'pizza', 'passeio', 'praia', 'show', 'netflix', 'streaming'],
    guardar: ['guardar', 'guardei', 'poupanca', 'reserva', 'cofrinho', 'investimento']
}
const OLD_MAP = { casa: 'essenciais', mercado: 'essenciais', transporte: 'essenciais', dividas: 'essenciais', lazer: 'estilo', guardar: 'financeiras' }

function plain(text) {
    return String(text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

export function guessCategory(description, categories = []) {
    const words = plain(description).split(/[^a-z0-9]+/).filter(Boolean)
    const ids = new Set(categories.map((category) => category.id))
    for (const [id, list] of Object.entries(WORDS)) {
        if (!words.some((word) => list.includes(word))) continue
        if (ids.has(id)) return id
        if (ids.has(OLD_MAP[id])) return OLD_MAP[id]
    }
    return null
}
