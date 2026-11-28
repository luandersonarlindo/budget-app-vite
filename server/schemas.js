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

export const deleteAccountSchema = z.object({ confirm: z.literal('APAGAR') }).strict()
