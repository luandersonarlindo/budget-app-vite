// API do Budget App (Hono). Roda igual na Vercel (api/index.js) e no Docker local (server/dev.js).
import { Hono } from 'hono'
import { query } from './db.js'
import {
    acceptInviteSchema, addKeySchema, createSpaceSchema, deleteAccountSchema, inboxClearSchema, inboxSchema,
    inviteSchema, logSchema, memberKeySchema, putSpaceSchema, putVaultSchema, rekeySchema
} from './schemas.js'
import * as spaces from './spaces.js'
import { deleteAccount, exportAccount } from './account.js'
import { audit } from './audit.js'
import { addKey, deleteKey, listKeys, markKeyUsed } from './keys.js'
import { getVault, putVault, resetVault } from './vault.js'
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
        // 204, e não 404: "ainda não há cópia" é uma resposta normal. Um 404 de verdade (rota errada)
        // não pode ser lido como "sem cópia", ou um celular novo ofereceria criar outra em vez de destrancar a que existe.
        if (!vault) return c.body(null, 204)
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

    // Recomeçar a cópia: apaga o cofre trancado e as chaves desta conta (o aparelho liga uma cópia nova em seguida).
    app.delete('/vault', requireUser, async (c) => {
        const existed = await resetVault(c.get('userId'))
        await audit(c.get('userId'), 'copia_recomecada', { existia: existed })
        return c.body(null, 204)
    })

    // Chaves embrulhadas (código de recuperação e códigos temporários de outro aparelho).
    app.get('/keys', requireUser, async (c) => c.json({ keys: await listKeys(c.get('userId')) }))

    app.post('/keys', requireUser, async (c) => {
        const parsed = addKeySchema.safeParse(await c.req.json().catch(() => null))
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const result = await addKey(c.get('userId'), parsed.data)
        if (!result.ok) {
            const error = parsed.data.kind === 'trusted'
                ? 'Você já tem 3 pessoas de confiança. Remova uma para criar outra.'
                : 'Já existem códigos ativos demais. Espere eles vencerem (15 minutos).'
            return c.json({ error }, 429)
        }
        const action = { recovery: 'codigo_recuperacao_criado', device: 'codigo_aparelho_criado', trusted: 'codigo_confianca_criado' }[parsed.data.kind]
        await audit(c.get('userId'), action, { id: result.id })
        return c.json({ id: result.id }, 201)
    })

    app.post('/keys/:id/used', requireUser, async (c) => {
        await markKeyUsed(c.get('userId'), c.req.param('id'))
        await audit(c.get('userId'), 'codigo_usado', { id: c.req.param('id') })
        return c.body(null, 204)
    })

    app.delete('/keys/:id', requireUser, async (c) => {
        const removed = await deleteKey(c.get('userId'), c.req.param('id'))
        if (removed) await audit(c.get('userId'), 'codigo_apagado', { id: c.req.param('id') })
        return removed ? c.body(null, 204) : c.json({ error: 'Código não encontrado.' }, 404)
    })

    // ---- Uso compartilhado (passo 8: RF-44 a RF-48) ----
    // O servidor só confere quem participa e com que papel; o conteúdo chega trancado.
    const body = async (c, schema) => schema.safeParse(await c.req.json().catch(() => null))
    const ROLES_BY_KIND = { casa: ['parceiro'], negocio: ['socio', 'caixa', 'contador'] }
    const forbidden = (c) => c.json({ error: 'Você não participa deste espaço.' }, 403)

    // dono, parceiro e sócio leem e gravam; o caixa não passa daqui.
    const requireReader = async (c, next) => {
        if (!(await spaces.canRead(c.req.param('id'), c.get('userId')))) return forbidden(c)
        await next()
    }
    // O contador (RF-50) lê, mas não grava dados, histórico nem a fila do caixa.
    const requireWriter = async (c, next) => {
        if (!(await spaces.canWrite(c.req.param('id'), c.get('userId')))) return c.json({ error: 'Você só pode ler este espaço.' }, 403)
        await next()
    }
    const requireOwner = async (c, next) => {
        if ((await spaces.membership(c.req.param('id'), c.get('userId'))) !== 'dono') return c.json({ error: 'Só quem criou pode fazer isso.' }, 403)
        await next()
    }

    app.get('/spaces', requireUser, async (c) => c.json({ spaces: await spaces.listSpaces(c.get('userId')) }))

    app.post('/spaces', requireUser, async (c) => {
        const parsed = await body(c, createSpaceSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const result = await spaces.createSpace(c.get('userId'), parsed.data)
        if (!result.ok) return c.json({ error: 'Você já criou espaços demais.' }, 429)
        await audit(c.get('userId'), 'espaco_criado', { id: result.id, kind: parsed.data.kind })
        return c.json({ id: result.id }, 201)
    })

    app.delete('/spaces/:id', requireUser, requireOwner, async (c) => {
        await spaces.deleteSpace(c.req.param('id'), c.get('userId'))
        await audit(c.get('userId'), 'espaco_apagado', { id: c.req.param('id') })
        return c.body(null, 204)
    })

    app.get('/spaces/:id/data', requireUser, requireReader, async (c) => {
        const data = await spaces.getSpaceData(c.req.param('id'))
        if (!data?.ciphertext) return c.json({ version: data?.version || 0 })
        const etag = `"${data.version}"`
        if (c.req.header('If-None-Match') === etag) return c.body(null, 304)
        c.header('ETag', etag)
        return c.json({ version: data.version, iv: data.iv, ciphertext: data.ciphertext })
    })

    app.put('/spaces/:id/data', requireUser, requireWriter, async (c) => {
        const parsed = await body(c, putSpaceSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const { version, keyEpoch, iv, ciphertext } = parsed.data
        const result = await spaces.putSpaceData(c.req.param('id'), { expectedVersion: version, keyEpoch, iv, ciphertext })
        if (!result.ok) {
            const current = result.current
            return c.json({ error: 'A outra pessoa salvou antes.', current: current && { version: current.version, keyEpoch: current.keyEpoch, iv: current.iv, ciphertext: current.ciphertext } }, 409)
        }
        return c.json({ version: result.version })
    })

    app.get('/spaces/:id/members', requireUser, requireReader, async (c) => c.json({ members: await spaces.listMembers(c.req.param('id')) }))

    app.put('/spaces/:id/key', requireUser, requireReader, async (c) => {
        const parsed = await body(c, memberKeySchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const saved = await spaces.setMemberKey(c.req.param('id'), c.get('userId'), parsed.data)
        return saved ? c.body(null, 204) : c.json({ error: 'A chave do espaço mudou. Sincronize de novo.' }, 409)
    })

    // Troca de chave depois que alguém saiu (D7, opção C): só o dono, com os dados já trancados com a chave nova.
    app.get('/spaces/:id/member-keys', requireUser, requireOwner, async (c) => c.json({ members: await spaces.listMemberKeys(c.req.param('id')) }))

    app.post('/spaces/:id/rekey', requireUser, requireOwner, async (c) => {
        const parsed = await body(c, rekeySchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const result = await spaces.rekeySpace(c.req.param('id'), c.get('userId'), parsed.data)
        if (!result.ok) return c.json({ error: 'O espaço mudou enquanto a chave era trocada. Tente de novo.' }, 409)
        await audit(c.get('userId'), 'chave_trocada', { id: c.req.param('id'), epoch: result.keyEpoch })
        return c.json({ version: result.version, keyEpoch: result.keyEpoch })
    })

    // Sair (a própria pessoa) não avisa ninguém. Tirar outra pessoa: só o dono.
    app.delete('/spaces/:id/members/:userId', requireUser, async (c) => {
        const me = c.get('userId')
        const target = c.req.param('userId')
        const role = await spaces.membership(c.req.param('id'), me)
        if (!role) return forbidden(c)
        if (target !== me && role !== 'dono') return c.json({ error: 'Só quem criou pode tirar alguém.' }, 403)
        if (target === me && role === 'dono') return c.json({ error: 'Quem criou não sai: pare de dividir.' }, 400)
        const removed = await spaces.removeMember(c.req.param('id'), target)
        if (removed) await audit(me, target === me ? 'saiu_do_espaco' : 'pessoa_removida', { id: c.req.param('id') })
        return removed ? c.body(null, 204) : c.json({ error: 'Essa pessoa não participa.' }, 404)
    })

    app.post('/spaces/:id/invites', requireUser, requireOwner, async (c) => {
        const parsed = await body(c, inviteSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const kind = (await spaces.listSpaces(c.get('userId'))).find((space) => space.id === c.req.param('id'))?.kind
        if (!ROLES_BY_KIND[kind]?.includes(parsed.data.role)) return c.json({ error: 'Esse papel não existe aqui.' }, 400)
        if (parsed.data.role !== 'caixa' && !(parsed.data.salt && parsed.data.wrappedKey)) return c.json({ error: 'Dados inválidos.' }, 400)
        // Convite com a chave velha não sai antes da troca de chave.
        if (parsed.data.role !== 'caixa' && (await spaces.rekeyPending(c.req.param('id')))) return c.json({ error: 'A chave do espaço está sendo trocada. Tente de novo em instantes.' }, 409)
        const result = await spaces.createInvite(c.req.param('id'), c.get('userId'), parsed.data)
        if (!result.ok) return c.json({ error: `Já são ${spaces.MAX_MEMBERS} pessoas.` }, 429)
        await audit(c.get('userId'), 'convite_criado', { id: c.req.param('id'), role: parsed.data.role })
        return c.json({ id: result.id }, 201)
    })

    app.get('/invites/:inviteId', requireUser, async (c) => {
        const invite = await spaces.readInvite(c.req.param('inviteId'))
        if (!invite) return c.json({ error: 'Este convite venceu ou já foi usado. Peça um novo.' }, 404)
        return c.json(invite)
    })

    app.post('/invites/:inviteId/accept', requireUser, async (c) => {
        const parsed = await body(c, acceptInviteSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const invite = await spaces.readInvite(c.req.param('inviteId'))
        if (invite && invite.role !== 'caixa' && !parsed.data.wrappedKey) return c.json({ error: 'Dados inválidos.' }, 400)
        const result = await spaces.acceptInvite(c.req.param('inviteId'), c.get('userId'), parsed.data)
        if (!result.ok) {
            return result.reason === 'already'
                ? c.json({ error: 'Você já participa.' }, 409)
                : c.json({ error: 'Este convite venceu ou já foi usado. Peça um novo.' }, 404)
        }
        await audit(c.get('userId'), 'convite_aceito', { id: result.spaceId, role: result.role })
        return c.json({ spaceId: result.spaceId, role: result.role })
    })

    // Histórico do negócio (RF-46): só cresce. Não existe rota para mudar ou apagar.
    app.get('/spaces/:id/log', requireUser, requireReader, async (c) => c.json({ entries: await spaces.readLog(c.req.param('id')) }))

    app.post('/spaces/:id/log', requireUser, requireWriter, async (c) => {
        const parsed = await body(c, logSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        await spaces.appendLog(c.req.param('id'), c.get('userId'), parsed.data.entries)
        return c.body(null, 204)
    })

    // Vendas do caixa (RF-48): qualquer participante manda; só quem lê o negócio abre e tira da fila.
    app.post('/spaces/:id/inbox', requireUser, async (c) => {
        const role = await spaces.membership(c.req.param('id'), c.get('userId'))
        if (!role || role === 'contador') return forbidden(c)
        const parsed = await body(c, inboxSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        const result = await spaces.postInbox(c.req.param('id'), c.get('userId'), parsed.data.payload)
        if (!result.ok) return c.json({ error: 'Muitas vendas esperando o dono abrir o app.' }, 429)
        return c.body(null, 201)
    })

    app.get('/spaces/:id/inbox', requireUser, requireReader, async (c) => c.json({ entries: await spaces.readInbox(c.req.param('id')) }))

    app.post('/spaces/:id/inbox/clear', requireUser, requireWriter, async (c) => {
        const parsed = await body(c, inboxClearSchema)
        if (!parsed.success) return c.json({ error: 'Dados inválidos.' }, 400)
        await spaces.clearInbox(c.req.param('id'), parsed.data.ids)
        return c.body(null, 204)
    })

    // Minha conta (RF-41): baixar tudo e apagar a conta.
    app.get('/account/export', requireUser, async (c) => {
        const data = await exportAccount(c.get('userId'))
        if (!data) return c.json({ error: 'Conta não encontrada.' }, 404)
        c.header('Content-Disposition', 'attachment; filename="budget-app-minha-conta.json"')
        return c.json(data)
    })

    app.delete('/account', requireUser, async (c) => {
        const parsed = deleteAccountSchema.safeParse(await c.req.json().catch(() => null))
        if (!parsed.success) return c.json({ error: 'Para apagar a conta, digite APAGAR.' }, 400)
        const removed = await deleteAccount(c.get('userId'))
        if (removed) await audit(c.get('userId'), 'conta_apagada', {})
        return removed ? c.body(null, 204) : c.json({ error: 'Conta não encontrada.' }, 404)
    })

    app.notFound((c) => c.json({ error: 'Rota não encontrada.' }, 404))
    return app
}

export default createApp({
    getUserId: getUserIdFromRequest,
    authHandler: (request) => getAuth().handler(request)
})
