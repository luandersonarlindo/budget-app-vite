export const DEFAULT_CATEGORIES = [
    { id: 'essenciais', name: 'Essencial', description: 'Contas da casa: aluguel, luz, água, mercado, transporte', isDefault: true, defaultPercent: 50 },
    { id: 'financeiras', name: 'Reserva', description: 'Dinheiro guardado para emergências ou objetivos', isDefault: true, defaultPercent: 20 },
    { id: 'estilo', name: 'Lazer', description: 'Passeios, delivery, hobbies e extras', isDefault: true, defaultPercent: 30 }
]

// Nomes usados antes de 2026-11. Só são trocados se o usuário não tiver renomeado a categoria.
const LEGACY_NAMES = {
    essenciais: 'Gastos Essenciais',
    financeiras: 'Prioridades Financeiras',
    estilo: 'Estilo de Vida'
}

export function renameLegacyCategory(category) {
    if (!category || LEGACY_NAMES[category.id] !== category.name) return category

    const current = DEFAULT_CATEGORIES.find((item) => item.id === category.id)
    return { ...category, name: current.name, description: current.description }
}
