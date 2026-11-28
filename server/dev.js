// Servidor local da API (Docker ou npm run api). O Vite repassa /api para cá (server.proxy).
import { serve } from '@hono/node-server'
import app from './app.js'

const port = Number(process.env.API_PORT) || 3001
serve({ fetch: app.fetch, port, hostname: '0.0.0.0' }, () => {
    console.log(`API em http://localhost:${port}/api/health`)
})
