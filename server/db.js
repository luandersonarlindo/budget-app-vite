// Conexão com o PostgreSQL (Neon em produção, Docker no desenvolvimento) pelo driver pg.
// Em produção, DATABASE_URL é a URL "com pool" do Neon (host com -pooler): a Vercel sobe várias
// instâncias e o pooler aguenta as conexões. Toda consulta é parametrizada ($1, $2...).
import pg from 'pg'

let pool = null

export function getPool() {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não definida')
    if (!pool) {
        pool = new pg.Pool({
            connectionString: process.env.DATABASE_URL,
            max: Number(process.env.DATABASE_POOL_MAX) || 5,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000
        })
    }
    return pool
}

export function query(text, params = []) {
    return getPool().query(text, params)
}

export async function closePool() {
    if (pool) await pool.end()
    pool = null
}
