// Uso compartilhado (passo 8). O servidor guarda só o que vem trancado do aparelho e confere
// quem participa e com que papel. Regras:
// - dono: cria o espaço, convida, tira pessoas e apaga o espaço;
// - parceiro (casa) e sócio (negócio): leem e gravam tudo;
// - caixa (negócio): só manda vendas trancadas para a caixa de entrada; não lê nada;
// - contador (negócio, RF-50): lê tudo e não grava nada.
// Sair não avisa ninguém (S2-9, recomendação 5).
import { randomUUID } from 'node:crypto'
import { getPool, query } from './db.js'

export const MAX_SPACE_BYTES = 2 * 1024 * 1024
export const INVITE_DAYS = 7
export const MAX_SPACES_PER_USER = 5
export const MAX_MEMBERS = 6
const READERS = ['dono', 'parceiro', 'socio', 'contador']
const WRITERS = ['dono', 'parceiro', 'socio']

export async function membership(spaceId, userId) {
    const { rows } = await query('SELECT role FROM space_member WHERE space_id = $1 AND user_id = $2', [spaceId, userId])
    return rows[0]?.role || null
}

export async function canRead(spaceId, userId) {
    return READERS.includes(await membership(spaceId, userId))
}

export async function canWrite(spaceId, userId) {
    return WRITERS.includes(await membership(spaceId, userId))
}

export async function listSpaces(userId) {
    const { rows } = await query(
        `SELECT s.id, s.kind, s.owner_id, s.public_key, s.version, m.role, m.wrapped_key, m.display_name,
                (SELECT count(*)::int FROM space_member x WHERE x.space_id = s.id) AS members,
                (SELECT display_name FROM space_member o WHERE o.space_id = s.id AND o.role = 'dono') AS owner_name,
                (SELECT string_agg(x.display_name, ' e ' ORDER BY x.joined_at) FROM space_member x
                 WHERE x.space_id = s.id AND x.user_id <> $1 AND x.role <> 'caixa') AS others
         FROM space_member m JOIN space s ON s.id = m.space_id WHERE m.user_id = $1 ORDER BY s.created_at`,
        [userId]
    )
    return rows.map((row) => ({
        id: row.id, kind: row.kind, role: row.role, version: row.version, members: row.members, myName: row.display_name, ownerName: row.owner_name,
        others: row.role === 'caixa' ? null : row.others,
        isOwner: row.owner_id === userId, publicKey: row.public_key, wrappedKey: row.role === 'caixa' ? null : row.wrapped_key
    }))
}

export async function createSpace(userId, { kind, displayName, wrappedKey, publicKey }) {
    const { rows } = await query("SELECT count(*)::int AS n FROM space WHERE owner_id = $1", [userId])
    if (rows[0].n >= MAX_SPACES_PER_USER) return { ok: false }
    const id = randomUUID()
    const client = await getPool().connect()
    try {
        await client.query('BEGIN')
        await client.query('INSERT INTO space (id, kind, owner_id, public_key) VALUES ($1, $2, $3, $4)', [id, kind, userId, kind === 'negocio' ? publicKey : null])
        await client.query('INSERT INTO space_member (space_id, user_id, role, display_name, wrapped_key) VALUES ($1, $2, $3, $4, $5)', [id, userId, 'dono', displayName, wrappedKey])
        await client.query('COMMIT')
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {})
        throw error
    } finally {
        client.release()
    }
    return { ok: true, id }
}

export async function getSpaceData(spaceId) {
    const { rows } = await query('SELECT version, iv, ciphertext FROM space WHERE id = $1', [spaceId])
    return rows[0] || null
}

// Mesma regra do cofre: grava só se a versão conhecida for a atual.
export async function putSpaceData(spaceId, { expectedVersion, iv, ciphertext }) {
    const size = Buffer.byteLength(ciphertext, 'utf8')
    const { rows } = await query(
        `UPDATE space SET version = version + 1, iv = $2, ciphertext = $3, size_bytes = $4, updated_at = now()
         WHERE id = $1 AND version = $5 RETURNING version`,
        [spaceId, iv, ciphertext, size, expectedVersion]
    )
    if (rows[0]) return { ok: true, version: rows[0].version }
    return { ok: false, current: await getSpaceData(spaceId) }
}

export async function listMembers(spaceId) {
    const { rows } = await query('SELECT user_id, role, display_name, joined_at FROM space_member WHERE space_id = $1 ORDER BY joined_at', [spaceId])
    return rows.map((row) => ({ userId: row.user_id, role: row.role, name: row.display_name, joinedAt: row.joined_at }))
}

export async function setMemberKey(spaceId, userId, wrappedKey) {
    await query("UPDATE space_member SET wrapped_key = $3 WHERE space_id = $1 AND user_id = $2 AND role <> 'caixa'", [spaceId, userId, wrappedKey])
}

export async function createInvite(spaceId, userId, { role, salt, wrappedKey }) {
    await query('DELETE FROM space_invite WHERE expires_at < now()')
    const { rows } = await query('SELECT count(*)::int AS n FROM space_member WHERE space_id = $1', [spaceId])
    if (rows[0].n >= MAX_MEMBERS) return { ok: false }
    const id = randomUUID()
    await query(
        `INSERT INTO space_invite (id, space_id, role, salt, wrapped_key, created_by, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, now() + ($7 || ' days')::interval)`,
        [id, spaceId, role, role === 'caixa' ? null : salt, role === 'caixa' ? null : wrappedKey, userId, String(INVITE_DAYS)]
    )
    return { ok: true, id }
}

export async function readInvite(inviteId) {
    const { rows } = await query(
        `SELECT i.id, i.space_id, i.role, i.salt, i.wrapped_key, i.expires_at, s.kind, s.public_key,
                (SELECT display_name FROM space_member m WHERE m.space_id = s.id AND m.role = 'dono') AS owner_name
         FROM space_invite i JOIN space s ON s.id = i.space_id WHERE i.id = $1 AND i.expires_at > now()`,
        [inviteId]
    )
    const row = rows[0]
    if (!row) return null
    return { id: row.id, spaceId: row.space_id, role: row.role, kind: row.kind, ownerName: row.owner_name, salt: row.salt, wrappedKey: row.wrapped_key, publicKey: row.public_key, expiresAt: row.expires_at }
}

// Aceitar: o convite é de uso único. Quem já participa não entra de novo.
export async function acceptInvite(inviteId, userId, { displayName, wrappedKey }) {
    const client = await getPool().connect()
    try {
        await client.query('BEGIN')
        const { rows } = await client.query('DELETE FROM space_invite WHERE id = $1 AND expires_at > now() RETURNING space_id, role', [inviteId])
        if (!rows[0]) {
            await client.query('ROLLBACK')
            return { ok: false, reason: 'invalid' }
        }
        const { space_id: spaceId, role } = rows[0]
        const inserted = await client.query(
            `INSERT INTO space_member (space_id, user_id, role, display_name, wrapped_key) VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (space_id, user_id) DO NOTHING RETURNING role`,
            [spaceId, userId, role, displayName, role === 'caixa' ? null : wrappedKey]
        )
        if (!inserted.rows[0]) {
            await client.query('ROLLBACK')
            return { ok: false, reason: 'already' }
        }
        await client.query('COMMIT')
        return { ok: true, spaceId, role }
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {})
        throw error
    } finally {
        client.release()
    }
}

// Sair (a própria pessoa) ou tirar alguém (só o dono). O dono não sai: apaga o espaço.
export async function removeMember(spaceId, userId) {
    const { rowCount } = await query("DELETE FROM space_member WHERE space_id = $1 AND user_id = $2 AND role <> 'dono'", [spaceId, userId])
    return rowCount > 0
}

export async function deleteSpace(spaceId, ownerId) {
    const { rowCount } = await query('DELETE FROM space WHERE id = $1 AND owner_id = $2', [spaceId, ownerId])
    return rowCount > 0
}

export async function appendLog(spaceId, userId, entries) {
    for (const entry of entries) {
        await query('INSERT INTO space_log (space_id, user_id, iv, ciphertext) VALUES ($1, $2, $3, $4)', [spaceId, userId, entry.iv, entry.ciphertext])
    }
}

export async function readLog(spaceId, limit = 300) {
    const { rows } = await query(
        `SELECT l.id, l.iv, l.ciphertext, l.created_at, l.user_id FROM space_log l WHERE l.space_id = $1 ORDER BY l.id DESC LIMIT $2`,
        [spaceId, limit]
    )
    return rows.map((row) => ({ id: Number(row.id), iv: row.iv, ciphertext: row.ciphertext, at: row.created_at, userId: row.user_id }))
}

export async function postInbox(spaceId, userId, payload) {
    const { rows } = await query('SELECT count(*)::int AS n FROM space_inbox WHERE space_id = $1', [spaceId])
    if (rows[0].n >= 500) return { ok: false }
    await query('INSERT INTO space_inbox (space_id, user_id, payload) VALUES ($1, $2, $3)', [spaceId, userId, payload])
    return { ok: true }
}

export async function readInbox(spaceId) {
    const { rows } = await query('SELECT id, user_id, payload, created_at FROM space_inbox WHERE space_id = $1 ORDER BY id', [spaceId])
    return rows.map((row) => ({ id: Number(row.id), userId: row.user_id, payload: row.payload, at: row.created_at }))
}

export async function clearInbox(spaceId, ids) {
    await query('DELETE FROM space_inbox WHERE space_id = $1 AND id = ANY($2::bigint[])', [spaceId, ids])
}

export async function exportSpaces(userId) {
    const { rows } = await query(
        `SELECT s.id, s.kind, m.role, m.display_name, m.joined_at, s.version, s.size_bytes FROM space_member m JOIN space s ON s.id = m.space_id WHERE m.user_id = $1`,
        [userId]
    )
    return rows
}
