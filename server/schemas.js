// Validação (Zod) do que chega nas rotas da API.
import { z } from 'zod'
import { MAX_VAULT_BYTES } from './vault.js'

const base64 = z.string().regex(/^[A-Za-z0-9+/]+={0,2}$/, 'base64 inválido')

export const putVaultSchema = z.object({
    version: z.number().int().min(0),
    iv: base64.min(16).max(32),
    ciphertext: base64.min(1).max(Math.ceil(MAX_VAULT_BYTES * 4 / 3) + 4)
}).strict()

export const addKeySchema = z.object({
    kind: z.enum(['recovery', 'device', 'trusted']),
    label: z.string().trim().min(1).max(80),
    salt: base64.min(16).max(64),
    wrappedKey: base64.min(40).max(200)
}).strict()

// Uso compartilhado (passo 8). Tudo o que é dos lançamentos chega trancado (base64).
// A chave do espaço junto com a chave privada da pessoa, trancadas pela chave da cópia dela.
const bundle = z.string().min(16).max(2000)
const memberPublicKey = z.string().min(40).max(400)
export const createSpaceSchema = z.object({
    kind: z.enum(['casa', 'negocio']),
    displayName: z.string().trim().min(1).max(80),
    wrappedKey: bundle,
    publicKey: z.string().min(40).max(400).optional()
}).strict().refine((value) => value.kind === 'casa' || Boolean(value.publicKey), { message: 'publicKey' })

// keyEpoch: a troca de chave em que o aparelho está; gravar com a chave velha é recusado (409).
export const putSpaceSchema = putVaultSchema.extend({ keyEpoch: z.number().int().min(0) }).strict()

export const rekeySchema = z.object({
    version: z.number().int().min(0),
    keyEpoch: z.number().int().min(0),
    iv: base64.min(16).max(32),
    ciphertext: base64.min(1).max(Math.ceil(MAX_VAULT_BYTES * 4 / 3) + 4),
    wrappedKey: bundle,
    publicKey: z.string().min(40).max(400).optional(),
    memberKeys: z.array(z.object({ userId: z.string().min(1).max(100), sealed: z.string().min(40).max(1000) }).strict()).max(10)
}).strict()

export const inviteSchema = z.object({
    role: z.enum(['parceiro', 'socio', 'caixa', 'contador']),
    salt: base64.min(16).max(64).optional(),
    wrappedKey: base64.min(40).max(200).optional()
}).strict()

export const acceptInviteSchema = z.object({
    displayName: z.string().trim().min(1).max(80),
    wrappedKey: bundle.optional(),
    publicKey: memberPublicKey.optional()
}).strict()

export const memberKeySchema = z.object({ wrappedKey: bundle, publicKey: memberPublicKey.optional(), keyEpoch: z.number().int().min(0) }).strict()

const logEntry = z.object({ iv: base64.min(16).max(32), ciphertext: base64.min(1).max(4096) }).strict()
export const logSchema = z.object({ entries: z.array(logEntry).min(1).max(50) }).strict()
export const inboxSchema = z.object({ payload: z.string().min(40).max(4096) }).strict()
export const inboxClearSchema = z.object({ ids: z.array(z.number().int().positive()).min(1).max(500) }).strict()

export const deleteAccountSchema = z.object({ confirm: z.literal('APAGAR') }).strict()
