// Avisa os ganchos (useBudgets, useBusiness, useCategories) que os dados do aparelho foram trocados
// por fora da tela, pela sincronização com a conta (etapa 5). Eles releem o localStorage.
export const DATA_REPLACED = 'budget-data-replaced'

export function notifyDataReplaced() {
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(DATA_REPLACED))
}

export function onDataReplaced(handler) {
    window.addEventListener(DATA_REPLACED, handler)
    return () => window.removeEventListener(DATA_REPLACED, handler)
}
