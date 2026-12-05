// Minha conta (etapa 6, RF-41): baixar tudo o que o servidor guarda da pessoa e apagar a conta.
// As tabelas session, account, vault e key_wrap apagam em cascata junto com "user".
import { getPool, query } from './db.js'
import { exportSpaces } from './spaces.js'

export async function exportAccount(userId) {
    const user = (await query('SELECT id, name, email, "emailVerified", "createdAt", "updatedAt", "consentAt" FROM "user" WHERE id = $1', [userId])).rows[0]
    if (!user) return null
    const sessions = (await query('SELECT "createdAt", "updatedAt", "expiresAt", "userAgent" FROM session WHERE "userId" = $1 ORDER BY "createdAt" DESC', [userId])).rows
    const accounts = (await query('SELECT "providerId", "createdAt" FROM account WHERE "userId" = $1', [userId])).rows
    const vault = (await query('SELECT version, updated_at, size_bytes, iv, ciphertext FROM vault WHERE user_id = $1', [userId])).rows[0] || null
    const keys = (await query('SELECT kind, label, created_at, last_used_at, expires_at FROM key_wrap WHERE user_id = $1 ORDER BY created_at DESC', [userId])).rows
    return {
        app: 'budget-app',
        exportedAt: new Date().toISOString(),
        explicacao: 'Tudo o que o servidor do Budget App guarda sobre você. A cópia dos lançamentos (vault) está criptografada com uma chave que só os seus aparelhos e o seu código de recuperação abrem.',
        user,
        loginMethods: accounts.map((account) => ({ provider: account.providerId, since: account.createdAt })),
        sessions,
        vault,
        keyWraps: keys,
        espacosDivididos: await exportSpaces(userId)
    }
}

// Apaga a conta e tudo o que depende dela, numa transação.
export async function deleteAccount(userId) {
    const client = await getPool().connect()
    try {
        await client.query('BEGIN')
        const { rows } = await client.query('SELECT email FROM "user" WHERE id = $1', [userId])
        if (!rows[0]) {
            await client.query('ROLLBACK')
            return false
        }
        await client.query('DELETE FROM verification WHERE identifier = $1 OR identifier LIKE $2', [rows[0].email, `%${rows[0].email}%`])
        await client.query('DELETE FROM "user" WHERE id = $1', [userId])
        await client.query('COMMIT')
        return true
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {})
        throw error
    } finally {
        client.release()
    }
}
