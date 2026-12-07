import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { cors } from 'hono/cors'
import { z } from 'zod'
import { getDb } from '../db'
import { gradeSite, websiteUrl } from '../services/grade-site'

const auditInput = z.object({
  url: z.string().trim().min(1).max(500),
  niche: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(100),
  country: z.enum(['US', 'UK', 'AU', 'CA', 'Other']),
})
const optInInput = z.object({
  token: z.string().max(5000),
  name: z.string().trim().min(2).max(100),
  business: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  preview: z.boolean(),
  consent: z.literal(true),
})

type Report = z.infer<typeof auditInput> & Awaited<ReturnType<typeof gradeSite>> & { expires: number }
const reportKey = process.env.GRADER_SIGNING_KEY
  ? createHash('sha256').update(process.env.GRADER_SIGNING_KEY).digest()
  : randomBytes(32)
const inFlightAlerts = new Set<string>()
let activeAudits = 0

function openReport(token: string): Report | null {
  try {
    const sealed = Buffer.from(token, 'base64url')
    const cipher = createDecipheriv('aes-256-gcm', reportKey, sealed.subarray(0, 12))
    cipher.setAuthTag(sealed.subarray(12, 28))
    const payload = Buffer.concat([cipher.update(sealed.subarray(28)), cipher.final()])
    const report = JSON.parse(payload.toString()) as Report
    return report.expires > Date.now() ? report : null
  } catch {
    return null
  }
}

export const graderRoutes = new Hono()
graderRoutes.use('*', cors({
  origin: process.env.GRADER_ORIGIN || 'http://localhost:5173',
  allowMethods: ['POST', 'OPTIONS'],
  allowHeaders: ['Content-Type'],
}))
graderRoutes.use('*', bodyLimit({ maxSize: 8192 }))

graderRoutes.post('/audit', async (c) => {
  const input = auditInput.safeParse(await c.req.json().catch(() => null))
  if (!input.success) return c.json({ error: 'Enter your website, industry and city.' }, 400)
  if (activeAudits >= 5) return c.json({ error: 'The grader is busy. Try again in a moment.' }, 429)

  activeAudits++
  try {
    const url = websiteUrl(input.data.url)
    url.pathname = '/'
    url.hash = ''
    url.search = ''
    const result = await gradeSite(url)
    const report: Report = { ...input.data, url: url.href, ...result, expires: Date.now() + 30 * 60_000 }
    const nonce = randomBytes(12)
    const cipher = createCipheriv('aes-256-gcm', reportKey, nonce)
    const payload = Buffer.concat([cipher.update(JSON.stringify(report)), cipher.final()])
    const token = Buffer.concat([nonce, cipher.getAuthTag(), payload]).toString('base64url')
    return c.json({ score: result.score, leaks: result.leaks.slice(0, 2), token })
  } catch {
    return c.json({ error: 'Could not read that homepage. Check the public URL and try again.' }, 422)
  } finally {
    activeAudits--
  }
})

graderRoutes.post('/opt-in', async (c) => {
  const input = optInInput.safeParse(await c.req.json().catch(() => null))
  if (!input.success) return c.json({ error: 'Enter your business, name and work email, then confirm consent.' }, 400)
  const report = openReport(input.data.token)
  if (!report) return c.json({ error: 'Run the audit again to get a fresh report.' }, 400)

  const { name, business, email, preview } = input.data
  const qualified = report.country !== 'Other' && report.score < 75
  const db = getDb()
  const key = `grader:${new URL(report.url).hostname.replace(/^www\./, '')}:${email}`
  const findLead = async () => (await db.find({
    collection: 'leads', where: { niche_city_key: { equals: key } }, limit: 1,
  })).docs[0]
  let lead = await findLead()
  const auditData = {
    leaks: report.leaks,
    country: report.country,
    qualified,
    consentAt: new Date().toISOString(),
    previewRequested: preview || lead?.auditData?.previewRequested === true,
    alerted: false,
  }
  if (!lead) {
    try {
      lead = await db.create({
        collection: 'leads',
        data: {
          id: crypto.randomUUID(), businessName: business, decisionMaker: name,
          niche: report.niche, city: report.city, state: report.country, websiteUrl: report.url,
          email, source: 'grader', nicheCityKey: key, auditScore: report.score, auditData,
          status: preview ? 'replied_interested' : 'new',
        },
      })
    } catch (error) {
      lead = await findLead()
      if (!lead) throw error
    }
  }

  const id = String(lead.id)
  if (preview && !lead.auditData?.previewRequested) {
    // Preserve any sales progress while recording the later explicit request.
    lead = await db.update({
      collection: 'leads', id,
      data: {
        auditData: { ...lead.auditData, previewRequested: true, alerted: false },
        ...(lead.status === 'new' ? { status: 'replied_interested' } : {}),
      },
    })
  }

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env
  if (qualified && !lead.auditData?.alerted && TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID && !inFlightAlerts.has(id)) {
    inFlightAlerts.add(id)
    try {
      const alert = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          link_preview_options: { is_disabled: true },
          text: [
            `Qualified grader opt-in: ${business}`, `${name} · ${email}`, report.url,
            `${report.city}, ${report.country} · ${report.niche} · ${report.score}/100`,
            `Preview requested: ${lead.auditData?.previewRequested ? 'yes' : 'no'}`,
            ...report.leaks.slice(0, 3),
          ].join('\n'),
        }),
      })
      if (!alert.ok) throw new Error('Telegram rejected the alert')
      const saved = await db.findByID({ collection: 'leads', id })
      const sameRequest = saved.auditData.previewRequested === lead.auditData.previewRequested
      await db.update({ collection: 'leads', id, data: { auditData: { ...saved.auditData, alerted: sameRequest } } })
    } catch {
      console.error(`Telegram alert failed for grader lead ${id}`)
    } finally {
      inFlightAlerts.delete(id)
    }
  }

  return c.json({ checklist: report.leaks, previewRequested: preview })
})
