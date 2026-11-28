// API do Budget App (Hono). Roda igual na Vercel (api/index.js) e no Docker local (server/dev.js).
import { Hono } from 'hono'
import { query } from './db.js'
import { putVaultSchema } from './schemas.js'
import { getVault, putVault } from './vault.js'
import { getAuth, getUserIdFromRequest, googleEnabled } from './auth.js'
import { checkSmtp } from './mail.js'

// getUserId: devolve o id de quem está logado (ou null).
// authHandler: as rotas /api/auth/* do Better Auth. Os testes montam o app sem login de verdade.
export function createApp({ getUserId = async () => null, authHandler = null } = {}) {
    const app = new Hono().basePath('/api')

    if (authHandler) app.on(['GET', 'POST'], '/auth/*', (c) => authHandler(c.req.raw))

    // O que a tela de entrar deve mostrar (o botão do Google só existe com as credenciais e fora das prévias).
    app.get('/auth-config', (c) => c.json({ google: googleEnabled() }))

    app.use('*', async (c, next) => {
        await next()
        c.header('Cache-Control', 'no-store')
    })

    app.onError((error, c) => {
        console.error('[api]', error)
        return c.json({ error: 'Erro interno. Tente de novo em instantes.' }, 500)
    })

    // Diagnóstico sem expor segredos: só diz SE cada variável existe e o código do erro de conexão.
    app.get('/health', async (c) => {
        const env = process.env
        const config = {
            DATABASE_URL: Boolean(env.DATABASE_URL),
            BETTER_AUTH_SECRET: Boolean(env.BETTER_AUTH_SECRET),
            BETTER_AUTH_URL: Boolean(env.BETTER_AUTH_URL),
            SMTP: Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS),
            GOOGLE: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
            ambiente: env.VERCEL_ENV || 'local'
        }
        const smtp = c.req.query('smtp') === '1' ? await checkSmtp() : undefined
        try {
            await query('SELECT 1')
            return c.json({ ok: true, database: 'ok', config, smtp })
        } catch (error) {
            const motivo = !env.DATABASE_URL ? 'DATABASE_URL não definida neste ambiente' : `erro de conexão (${error.code || error.name || 'desconhecido'})`
            console.error('[api] health:', motivo, error.message)
            return c.json({ ok: false, database: 'indisponível', motivo, config, smtp }, 503)
        }
    })

    const requireUser = async (c, next) => {
        const userId = await getUserId(c.req.raw)
        if (!userId) return c.json({ error: 'Entre na sua conta.' }, 401)
        c.set('userId', userId)
        await next()
    }

    app.get('/vault', requireUser, async (c) => {
        const vault = await getVault(c.get('userId'))
        if (!vault) return c.json({ error: 'Sem cópia na conta.' }, 404)
        const etag = `"${vault.version}"`
        if (c.req.header('If-None-Match') === etag) return c.body(null, 304)
        c.header('ETag', etag)
        return c.json({ version: vault.version, iv: vault.iv, ciphertext: vault.ciphertext, updatedAt: vault.updated_at })
    })

    app.put('/vault', requireUser, async (c) => {
        const parsed = putVaultSchema.safeParse(await c.req.json().catch(() => null))
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const { version, iv, ciphertext } = parsed.data
        const result = await putVault(c.get('userId'), { expectedVersion: version, iv, ciphertext })
        if (!result.ok) {
            const current = result.current
            return c.json({ error: 'Outro aparelho salvou antes.', current: current && { version: current.version, iv: current.iv, ciphertext: current.ciphertext } }, 409)
        }
        return c.json({ version: result.version })
    })

    app.notFound((c) => c.json({ error: 'Rota não encontrada.' }, 404))
    return app
}

export default createApp({
    getUserId: getUserIdFromRequest,
    authHandler: (request) => getAuth().handler(request)
})
