// Leitura e gravação de JSON no armazenamento do aparelho (localStorage).
// Só para valores guardados como JSON. Valores simples ("1", "dark", "grande") ficam com getItem/setItem direto,
// porque gravar como JSON mudaria o formato que já está nos aparelhos.
// O localStorage é lido na hora de usar (não aqui em cima): os testes o trocam por um armazenamento em memória.

// Leitura que não quebra: falta, JSON inválido ou null devolvem `fallback`.
export function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback
    } catch {
        return fallback
    }
}

// Leitura estrita, para os dados do usuário (orçamentos, negócio, tipos): só falta ou vazio devolvem `fallback`.
// JSON inválido continua dando erro de propósito. Se engolisse o erro, o app começaria vazio e gravaria
// por cima do que está guardado.
export function readStoredJSON(key, fallback) {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
}

export function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
}
