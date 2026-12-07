import { createHmac, timingSafeEqual } from 'node:crypto'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { z } from 'zod'
import { getDb } from '../../db'
import { isAlreadyProcessed } from '../../services/idempotency'

const paymentEvent = z.object({
  type: z.enum(['payment.succeeded', 'payment.failed']),
  data: z.object({
    payment_id: z.string().min(1),
    metadata: z.object({ client_id: z.string().min(1) }),
    total_amount: z.number().int().nonnegative(),
    currency: z.string().length(3),
  }),
})

export const dodoWebhook = new Hono()
dodoWebhook.use('*', bodyLimit({ maxSize: 64 * 1024 }))

dodoWebhook.post('/', async (c) => {
  const secret = process.env.DODO_WEBHOOK_SECRET
  if (!secret) return c.json({ error: 'Webhook is disabled' }, 503)

  const id = c.req.header('webhook-id')
  const timestamp = c.req.header('webhook-timestamp')
  const signatures = c.req.header('webhook-signature')?.split(' ') ?? []
  if (!id || !timestamp || !/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) {
    return c.json({ error: 'Invalid signature' }, 401)
  }

  const raw = await c.req.text()
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64')
  if (!key.length) return c.json({ error: 'Webhook is disabled' }, 503)
  const expected = createHmac('sha256', key).update(id + '.' + timestamp + '.' + raw).digest()
  const valid = signatures.some((signature) => {
    if (!signature.startsWith('v1,')) return false
    const actual = Buffer.from(signature.slice(3), 'base64')
    return actual.length === expected.length && timingSafeEqual(actual, expected)
  })
  if (!valid) return c.json({ error: 'Invalid signature' }, 401)

  const rawEvent = await c.req.json().catch(() => null)
  if (typeof rawEvent?.type !== 'string') return c.json({ error: 'Invalid event' }, 400)
  if (!['payment.succeeded', 'payment.failed'].includes(rawEvent.type)) return c.json({ status: 'ignored' })
  const event = paymentEvent.safeParse(rawEvent)
  if (!event.success) return c.json({ error: 'Invalid payment event' }, 400)
  const { type, data } = event.data
  const db = getDb()
  const client = await db.findByID({ collection: 'clients', id: data.metadata.client_id }).catch(() => null)
  if (!client) return c.json({ error: 'Unknown payment client' }, 400)

  const keyId = type + ':' + data.payment_id
  if (await isAlreadyProcessed(db, 'billing-events', keyId)) return c.json({ status: 'already_processed' })
  try {
    // Record the payment for reconciliation. An operator confirms the milestone against the invoice.
    await db.create({
      collection: 'billing-events',
      data: {
        client: String(client.id), event_type: type, idempotency_key: keyId,
        amount_cents: data.total_amount, currency: data.currency.toLowerCase(),
        provider_data: { payment_id: data.payment_id, webhook_id: id },
      },
    })
  } catch (error) {
    if (await isAlreadyProcessed(db, 'billing-events', keyId)) return c.json({ status: 'already_processed' })
    throw error
  }
  return c.json({ status: 'processed' })
})
