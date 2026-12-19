// Cofre (etapa 5 usa de verdade): o pacote criptografado de cada pessoa, com versão para detectar conflito.
import { query } from './db.js'

export const MAX_VAULT_BYTES = 2 * 1024 * 1024

export async function getVault(userId) {
    const { rows } = await query('SELECT version, iv, ciphertext, updated_at FROM vault WHERE user_id = $1', [userId])
    return rows[0] || null
}

// Grava só se a versão conhecida pelo aparelho for a atual (expectedVersion 0 = ainda não existe).
// Devolve { ok: true, version } ou { ok: false, current } quando outro aparelho gravou antes.
export async function putVault(userId, { expectedVersion, iv, ciphertext }) {
    const size = Buffer.byteLength(ciphertext, 'utf8')
    if (expectedVersion === 0) {
        const { rows } = await query(
            `INSERT INTO vault (user_id, version, iv, ciphertext, size_bytes) VALUES ($1, 1, $2, $3, $4)
             ON CONFLICT (user_id) DO NOTHING RETURNING version`,
            [userId, iv, ciphertext, size]
        )
        if (rows[0]) return { ok: true, version: rows[0].version }
    } else {
        const { rows } = await query(
            `UPDATE vault SET version = version + 1, iv = $2, ciphertext = $3, size_bytes = $4, updated_at = now()
             WHERE user_id = $1 AND version = $5 RETURNING version`,
            [userId, iv, ciphertext, size, expectedVersion]
        )
        if (rows[0]) return { ok: true, version: rows[0].version }
    }
    return { ok: false, current: await getVault(userId) }
}


// Recomeçar a cópia (perdeu o código e nenhum aparelho tem a chave): apaga o cofre trancado e todos os
// embrulhos de chave desta pessoa. Só mexe nas linhas dela. O conteúdo antigo não tinha como ser aberto mesmo.
export async function resetVault(userId) {
    await query('DELETE FROM key_wrap WHERE user_id = $1', [userId])
    const { rowCount } = await query('DELETE FROM vault WHERE user_id = $1', [userId])
    return rowCount > 0
}
