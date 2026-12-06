// Uso compartilhado (passo 8). O servidor guarda só o que vem trancado do aparelho e confere
// quem participa e com que papel. Regras:
// - dono: cria o espaço, convida, tira pessoas e apaga o espaço;
// - parceiro (casa) e sócio (negócio): leem e gravam tudo;
// - caixa (negócio): só manda vendas trancadas para a caixa de entrada; não lê nada;
// - contador (negócio, RF-50): lê tudo e não grava nada.
// Sair não avisa ninguém (S2-9, recomendação 5).
// Quando alguém sai ou é tirado, a chave do espaço é trocada pelo dono (rekeySpace, decisão D7 opção C).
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
        `SELECT s.id, s.kind, s.owner_id, s.public_key, s.version, s.key_epoch, s.rekey_needed, m.role, m.wrapped_key, m.display_name,
                m.pending_key, m.member_public_key IS NOT NULL AS has_member_key,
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
        isOwner: row.owner_id === userId, publicKey: row.public_key, wrappedKey: row.role === 'caixa' ? null : row.wrapped_key,
        keyEpoch: row.key_epoch, rekeyNeeded: row.role === 'dono' ? row.rekey_needed : false,
        pendingKey: row.role === 'caixa' ? null : row.pending_key, hasMemberKey: row.has_member_key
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
    const { rows } = await query('SELECT version, key_epoch, iv, ciphertext FROM space WHERE id = $1', [spaceId])
    return rows[0] ? { version: rows[0].version, keyEpoch: rows[0].key_epoch, iv: rows[0].iv, ciphertext: rows[0].ciphertext } : null
}

// Mesma regra do cofre: grava só se a versão conhecida for a atual, e só com a chave atual.
export async function putSpaceData(spaceId, { expectedVersion, keyEpoch, iv, ciphertext }) {
    const size = Buffer.byteLength(ciphertext, 'utf8')
    const { rows } = await query(
        `UPDATE space SET version = version + 1, iv = $2, ciphertext = $3, size_bytes = $4, updated_at = now()
         WHERE id = $1 AND version = $5 AND key_epoch = $6 RETURNING version`,
        [spaceId, iv, ciphertext, size, expectedVersion, keyEpoch]
    )
    if (rows[0]) return { ok: true, version: rows[0].version }
    return { ok: false, current: await getSpaceData(spaceId) }
}

export async function listMembers(spaceId) {
    const { rows } = await query('SELECT user_id, role, display_name, joined_at FROM space_member WHERE space_id = $1 ORDER BY joined_at', [spaceId])
    return rows.map((row) => ({ userId: row.user_id, role: row.role, name: row.display_name, joinedAt: row.joined_at }))
}

// A pessoa guarda a chave do espaço (e a própria chave privada) trancadas pela cópia dela.
// Só vale com a chave atual: depois de uma troca, um aparelho atrasado não grava a chave velha.
export async function setMemberKey(spaceId, userId, { wrappedKey, publicKey, keyEpoch }) {
    const { rowCount } = await query(
        `UPDATE space_member m SET wrapped_key = $3, member_public_key = COALESCE($4, m.member_public_key), pending_key = NULL
         FROM space s WHERE s.id = m.space_id AND m.space_id = $1 AND m.user_id = $2 AND m.role <> 'caixa' AND s.key_epoch = $5`,
        [spaceId, userId, wrappedKey, publicKey || null, keyEpoch]
    )
    return rowCount > 0
}

// Para o dono trancar a chave nova para cada um (o caixa não tem chave).
export async function listMemberKeys(spaceId) {
    const { rows } = await query(
        "SELECT user_id, member_public_key FROM space_member WHERE space_id = $1 AND role NOT IN ('dono', 'caixa') ORDER BY joined_at",
        [spaceId]
    )
    return rows.map((row) => ({ userId: row.user_id, publicKey: row.member_public_key }))
}

// Troca a chave do espaço numa transação só: os dados voltam trancados com a chave nova, o dono guarda
// a dele, cada participante recebe a sua em pending_key e quem não tem par de chaves perde a chave
// (precisa de convite novo). Os convites abertos traziam a chave velha e são apagados.
export async function rekeySpace(spaceId, ownerId, { version, keyEpoch, iv, ciphertext, wrappedKey, publicKey, memberKeys }) {
    const client = await getPool().connect()
    try {
        await client.query('BEGIN')
        const { rows } = await client.query(
            `UPDATE space SET version = version + 1, key_epoch = key_epoch + 1, rekey_needed = false, iv = $2, ciphertext = $3,
                    size_bytes = $4, public_key = CASE WHEN kind = 'negocio' THEN COALESCE($7, public_key) ELSE NULL END, updated_at = now()
             WHERE id = $1 AND owner_id = $8 AND version = $5 AND key_epoch = $6 RETURNING version, key_epoch`,
            [spaceId, iv, ciphertext, Buffer.byteLength(ciphertext, 'utf8'), version, keyEpoch, publicKey || null, ownerId]
        )
        if (!rows[0]) {
            await client.query('ROLLBACK')
            return { ok: false }
        }
        await client.query("UPDATE space_member SET wrapped_key = $3, pending_key = NULL WHERE space_id = $1 AND user_id = $2 AND role = 'dono'", [spaceId, ownerId, wrappedKey])
        const sealed = new Map(memberKeys.map((item) => [item.userId, item.sealed]))
        const { rows: members } = await client.query("SELECT user_id FROM space_member WHERE space_id = $1 AND role NOT IN ('dono', 'caixa')", [spaceId])
        for (const { user_id: userId } of members) {
            await client.query(
                sealed.has(userId)
                    ? 'UPDATE space_member SET pending_key = $3 WHERE space_id = $1 AND user_id = $2'
                    : 'UPDATE space_member SET pending_key = NULL, wrapped_key = NULL WHERE space_id = $1 AND user_id = $2',
                sealed.has(userId) ? [spaceId, userId, sealed.get(userId)] : [spaceId, userId]
            )
        }
        await client.query('DELETE FROM space_invite WHERE space_id = $1', [spaceId])
        await client.query('COMMIT')
        return { ok: true, version: rows[0].version, keyEpoch: rows[0].key_epoch }
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {})
        throw error
    } finally {
        client.release()
    }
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
export async function acceptInvite(inviteId, userId, { displayName, wrappedKey, publicKey }) {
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
            `INSERT INTO space_member (space_id, user_id, role, display_name, wrapped_key, member_public_key) VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (space_id, user_id) DO NOTHING RETURNING role`,
            [spaceId, userId, role, displayName, role === 'caixa' ? null : wrappedKey, role === 'caixa' ? null : publicKey || null]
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
// Quem tinha a chave deixa o espaço marcado para a troca de chave, e os convites abertos, que trazem
// a chave velha, deixam de valer (gatilho space_member_left, em schema.sql; vale também para conta apagada).
export async function removeMember(spaceId, userId) {
    const { rowCount } = await query("DELETE FROM space_member WHERE space_id = $1 AND user_id = $2 AND role <> 'dono'", [spaceId, userId])
    return rowCount > 0
}

export async function rekeyPending(spaceId) {
    const { rows } = await query('SELECT rekey_needed FROM space WHERE id = $1', [spaceId])
    return Boolean(rows[0]?.rekey_needed)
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
