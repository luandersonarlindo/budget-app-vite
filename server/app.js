// API do Budget App (Hono). Roda igual na Vercel (api/index.js) e no Docker local (server/dev.js).
import { Hono } from 'hono'
import { query } from './db.js'
import { putVaultSchema } from './schemas.js'
import { getVault, putVault } from './vault.js'
import { getAuth, getUserIdFromRequest, googleEnabled } from './auth.js'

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

    app.get('/health', async (c) => {
        try {
            await query('SELECT 1')
            return c.json({ ok: true, database: 'ok' })
        } catch {
            return c.json({ ok: false, database: 'indisponível' }, 503)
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
