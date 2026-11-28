// Chaves embrulhadas (tabela key_wrap): a chave dos dados trancada por um código que só a pessoa tem.
// O servidor guarda o embrulho e não consegue abri-lo.
import { randomUUID } from 'node:crypto'
import { query } from './db.js'

export const DEVICE_CODE_MINUTES = 15
export const MAX_ACTIVE_DEVICE_CODES = 3
export const MAX_TRUSTED_PEOPLE = 3

export async function listKeys(userId) {
    await query('DELETE FROM key_wrap WHERE user_id = $1 AND expires_at IS NOT NULL AND expires_at < now()', [userId])
    const { rows } = await query(
        `SELECT id, kind, label, salt, wrapped_key, created_at, expires_at FROM key_wrap
         WHERE user_id = $1 ORDER BY created_at DESC`,
        [userId]
    )
    return rows.map((row) => ({
        id: row.id, kind: row.kind, label: row.label, salt: row.salt, wrappedKey: row.wrapped_key,
        createdAt: row.created_at, expiresAt: row.expires_at
    }))
}

// recovery: substitui o código de recuperação anterior. device: código temporário, vence em 15 minutos.
// trusted: código guardado por uma pessoa de confiança (RF-43), sem prazo, até 3 pessoas.
export async function addKey(userId, { kind, label, salt, wrappedKey }) {
    if (kind === 'recovery') {
        await query("DELETE FROM key_wrap WHERE user_id = $1 AND kind = 'recovery'", [userId])
    } else if (kind === 'trusted') {
        const { rows } = await query("SELECT count(*)::int AS n FROM key_wrap WHERE user_id = $1 AND kind = 'trusted'", [userId])
        if (rows[0].n >= MAX_TRUSTED_PEOPLE) return { ok: false, reason: 'limit' }
    } else {
        const { rows } = await query(
            "SELECT count(*)::int AS n FROM key_wrap WHERE user_id = $1 AND kind = 'device' AND expires_at > now()",
            [userId]
        )
        if (rows[0].n >= MAX_ACTIVE_DEVICE_CODES) return { ok: false, reason: 'limit' }
    }
    const id = randomUUID()
    await query(
        `INSERT INTO key_wrap (id, user_id, kind, label, salt, wrapped_key, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, CASE WHEN $3 = 'device' THEN now() + ($7 || ' minutes')::interval ELSE NULL END)`,
        [id, userId, kind, label, salt, wrappedKey, String(DEVICE_CODE_MINUTES)]
    )
    return { ok: true, id }
}

export async function deleteKey(userId, id) {
    const { rowCount } = await query('DELETE FROM key_wrap WHERE user_id = $1 AND id = $2', [userId, id])
    return rowCount > 0
}

export async function markKeyUsed(userId, id) {
    await query('UPDATE key_wrap SET last_used_at = now() WHERE user_id = $1 AND id = $2', [userId, id])
}
