// O botão Voltar do celular sobe um nível dentro do app (mês → lista, parte do Perfil → Perfil, formulário → tela de baixo),
// em vez de sair para a vitrine. Cada nível aberto empurra uma entrada no histórico; o Voltar tira a de cima e chama o `onBack` dela.
// Quando o app fecha o nível por conta própria (botão "Voltar" da tela), a entrada é desfeita com history.back(), sem chamar ninguém.
const layers = []
let ignore = 0
let installed = false

function onPop() {
    if (ignore > 0) {
        ignore -= 1
        return
    }
    const layer = layers.pop()
    if (!layer) return
    layer.popped = true
    layer.onBack()
}

export function pushLayer(onBack) {
    if (!installed) {
        window.addEventListener('popstate', onPop)
        installed = true
    }
    const layer = { onBack, popped: false }
    layers.push(layer)
    window.history.pushState({ ...(window.history.state || {}), backLayer: layers.length }, '')
    return layer
}

export function dropLayer(layer) {
    if (layer.popped) return
    const index = layers.indexOf(layer)
    if (index === -1) return
    layers.splice(index, 1)
    ignore += 1
    window.history.back()
}
