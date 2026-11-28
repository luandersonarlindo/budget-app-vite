// Function da Vercel: entrega todo /api/* ao app Hono (o vercel.json reescreve /api/(.*) para cá).
import app from '../server/app.js'

const handle = (request) => app.fetch(request)

export const GET = handle
export const POST = handle
export const PUT = handle
export const PATCH = handle
export const DELETE = handle
export const OPTIONS = handle
