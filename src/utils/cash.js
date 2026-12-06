// A sobra em notas e moedas do Real (mundo "A cédula", 2026-12-05): quem conta dinheiro na mão
// entende "4 notas de 100" mais rápido do que "R$ 413,00".
// Notas em circulação: 200, 100, 50, 20, 10, 5 e 2. O resto (menos de R$ 2) vai junto, em moedas.
const NOTES = [200, 100, 50, 20, 10, 5, 2]

// { notes: [{ value, count }], coins: number (em reais) } ou null quando não há o que mostrar.
// Acima de 30 notas, a lista vira ruído: devolve null e a tela mostra só o número.
export function cashBreakdown(amount) {
    const cents = Math.round(Number(amount) * 100)
    if (!Number.isFinite(cents) || cents <= 0) return null
    let rest = cents
    const notes = []
    for (const value of NOTES) {
        const count = Math.floor(rest / (value * 100))
        if (count > 0) {
            notes.push({ value, count })
            rest -= count * value * 100
        }
    }
    if (notes.reduce((sum, note) => sum + note.count, 0) > 30) return null
    return { notes, coins: rest / 100 }
}
