import { Hono } from 'hono'
import { leadRoutes } from './routes/leads'
import { clientRoutes } from './routes/clients'
import { graderRoutes } from './routes/grader'
import { dodoWebhook } from './routes/webhooks/dodo'
import { initializeDatabase } from './db/migrate'

const app = new Hono()

app.use('/api/*', async (c, next) => {
  const expected = process.env.API_KEY_INTERNAL
  if (!expected || c.req.header('x-api-key') !== expected) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
  await next()
})

app.route('/api/leads', leadRoutes)
app.route('/api/clients', clientRoutes)
app.route('/grader', graderRoutes)
app.route('/webhooks/dodo', dodoWebhook)
app.get('/health', (c) => c.json({ status: 'ok' }))

await initializeDatabase()

export default {
  port: Number(process.env.PORT ?? 3006),
  fetch: app.fetch,
}
