// Mudança de endereço (etapa 2 de docs/plano-deploy.md): do GitHub Pages para a Vercel.
// O build do GitHub Pages define VITE_MOVED_TO com o endereço novo (no workflow); a Vercel não define nada.
// Os dados ficam no localStorage, preso ao endereço: eles só passam de um para o outro pela cópia.

export const MOVED_TO = (import.meta.env.VITE_MOVED_TO || '').trim()
export const OLD_ADDRESS = 'luandersonarlindo.github.io/budget-app-vite'

// Este é o site antigo, que deve mandar as pessoas para o novo.
export function isOldSite() {
    return MOVED_TO !== ''
}
