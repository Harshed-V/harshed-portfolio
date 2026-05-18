import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import {
  ContactHttpError,
  type ContactPayload,
  extractContactMeta,
  sendContactEmail,
} from './src/lib/contact-mail'

function contactDevPlugin(): Plugin {
  return {
    name: 'contact-dev-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/contact' || req.method !== 'POST') {
          next()
          return
        }

        const chunks: Buffer[] = []
        for await (const chunk of req) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
        }

        const raw = Buffer.concat(chunks).toString('utf8').trim()
        let payload: ContactPayload = {}

        if (raw) {
          try {
            payload = JSON.parse(raw) as ContactPayload
          } catch {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'Invalid JSON payload.' }))
            return
          }
        }

        const env = loadEnv(server.config.mode, server.config.root, '')

        try {
          const message = await sendContactEmail(payload, {
            ...process.env,
            ...env,
          }, extractContactMeta(req.headers))
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ message }))
        } catch (error) {
          console.error('Contact form submission failed:', error)
          res.statusCode = error instanceof ContactHttpError ? error.status : 500
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(
            JSON.stringify({
              error: error instanceof Error ? error.message : 'Transmission failed. Please try again.',
            }),
          )
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite(),
    react(),
    tailwindcss(),
    tsconfigPaths(),
    contactDevPlugin(),
  ],
})
