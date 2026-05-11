import { Database } from 'bun:sqlite'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import * as schema from '../src/db/schema'
import { enrichEmailFromWebsite, computePriorityTier } from '../src/scraper/email-enricher'
import { validateEmail } from '../src/scraper/email-validator'
import { eq } from 'drizzle-orm'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const DB_PATH = './data/agency.db'
const CSV_PATH = resolve(__dirname, '../../outreach/lead-shortlist-2026-05-07.csv')

function parseArgs() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const skipEnrich = args.includes('--skip-enrich')
  const skipValidate = args.includes('--skip-validate')
  const csvOverride = args.indexOf('--csv')
  const csvPath = csvOverride >= 0 && args[csvOverride + 1] ? args[csvOverride + 1] : CSV_PATH
  return { dryRun, skipEnrich, skipValidate, csvPath }
}

interface CsvLead {
  business_name: string
  niche: string
  city: string
  website: string
  email: string
  phone: string
}

function parseCsv(path: string): CsvLead[] {
  const raw = readFileSync(path, 'utf-8')
  const lines = raw.trim().split('\n')
  if (lines.length < 2) return []
  const header = lines[0]!.split(',')
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line)
    const obj: any = {}
    header.forEach((h, i) => {
      obj[h.trim()] = (vals[i] ?? '').trim()
    })
    return obj as unknown as CsvLead
  })
}

function parseCsvLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        current += ch
      }
    } else {
      if (ch === '"') {
        inQuotes = true
      } else if (ch === ',') {
        result.push(current)
        current = ''
      } else {
        current += ch
      }
    }
  }
  result.push(current)
  return result
}

function makeNicheCityKey(niche: string, city: string, name: string): string {
  return `${niche}:${city}:${name.toLowerCase().replace(/[^a-z0-9]/g, '')}`
}

async function importLeads(db: ReturnType<typeof drizzle>, leads: CsvLead[]): Promise<{ imported: number; skipped: number }> {
  let imported = 0
  let skipped = 0

  for (const lead of leads) {
    if (!lead.business_name) {
      skipped++
      continue
    }

    const key = makeNicheCityKey(lead.niche, lead.city, lead.business_name)
    const hasWebsite = !!(lead.website && lead.website.trim())
    const hasPhone = !!(lead.phone && lead.phone.trim())
    const hasEmail = !!(lead.email && lead.email.trim())
    const tier = computePriorityTier(hasWebsite, hasPhone)
    const now = new Date().toISOString()
    const id = crypto.randomUUID()

    try {
      db.insert(schema.leads).values({
        id,
        businessName: lead.business_name,
        niche: lead.niche || 'hvac',
        city: lead.city || 'Austin',
        state: 'TX',
        websiteUrl: hasWebsite ? lead.website.trim() : null,
        email: hasEmail ? lead.email.trim().toLowerCase() : null,
        phone: hasPhone ? lead.phone.trim() : null,
        status: 'new',
        source: 'google_maps',
        nicheCityKey: key,
        priorityTier: tier,
        emailSource: hasEmail ? 'manual' : null,
        emailConfidence: hasEmail ? 'high' : null,
        emailStatus: hasEmail ? 'pending' : 'pending',
        createdAt: now,
        updatedAt: now,
      } as any).run()
      imported++
    } catch (err: any) {
      if (err.message?.includes('UNIQUE constraint')) {
        skipped++
      } else {
        console.error(`  Error importing "${lead.business_name}": ${err.message}`)
        skipped++
      }
    }
  }

  return { imported, skipped }
}

async function enrichLeads(db: ReturnType<typeof drizzle>, dryRun: boolean): Promise<{ processed: number; found: number; errors: string[] }> {
  const allLeads = db.select().from(schema.leads)
    .where(eq(schema.leads.status, 'new'))
    .all()

  const candidates = allLeads.filter((l: any) => {
    const hasWebsite = l.websiteUrl
    const alreadyEnriched = l.enrichedAt
    const alreadyHasEmail = l.email
    return hasWebsite && !alreadyEnriched && !alreadyHasEmail
  })

  const tierOrder: Record<string, number> = { hot: 0, warm: 1, low: 2 }
  candidates.sort((a: any, b: any) => {
    return (tierOrder[a.priorityTier] ?? 3) - (tierOrder[b.priorityTier] ?? 3)
  })

  console.log(`\nEnrichment candidates: ${candidates.length} (of ${allLeads.length} total leads)`)

  if (dryRun) {
    candidates.forEach((l: any, i: number) => {
      console.log(`  ${i + 1}. [${l.priorityTier}] ${l.businessName} -> ${l.websiteUrl}`)
    })
    return { processed: 0, found: 0, errors: [] }
  }

  let processed = 0
  let found = 0
  const errors: string[] = []

  for (const lead of candidates) {
    const websiteUrl = lead.websiteUrl!
    console.log(`  [${lead.priorityTier}] Enriching: ${lead.businessName} ...`)

    try {
      const result = await enrichEmailFromWebsite(websiteUrl, { timeoutMs: 15000, maxPages: 4 })

      const updateData: any = {
        enrichedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      if (result.email) {
        updateData.email = result.email
        updateData.emailSource = result.source
        updateData.emailConfidence = result.confidence
        updateData.emailStatus = 'pending'
        found++
        console.log(`    Found: ${result.email} (${result.source}, ${result.confidence})`)
      } else {
        updateData.enrichmentError = result.error ?? `No email found (${result.pagesChecked} pages)`
        console.log(`    No email found (${result.pagesChecked} pages checked)`)
      }

      db.update(schema.leads)
        .set(updateData)
        .where(eq(schema.leads.id, lead.id))
        .run()

      processed++
    } catch (err: any) {
      errors.push(`${lead.businessName}: ${err.message}`)
      console.log(`    Error: ${err.message}`)

      db.update(schema.leads)
        .set({
          enrichedAt: new Date().toISOString(),
          enrichmentError: err.message,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(schema.leads.id, lead.id))
        .run()

      processed++
    }

    if (processed < candidates.length) {
      const delay = 2000 + Math.random() * 3000
      await new Promise((r) => setTimeout(r, delay))
    }
  }

  return { processed, found, errors }
}

async function validateLeads(db: ReturnType<typeof drizzle>, dryRun: boolean): Promise<{ validated: number; valid: number; risky: number; invalid: number }> {
  const leads = db.select().from(schema.leads)
    .where(eq(schema.leads.emailStatus, 'pending'))
    .all()

  const withEmail = leads.filter((l: any) => l.email)

  console.log(`\nValidation candidates: ${withEmail.length}`)

  if (dryRun) {
    withEmail.forEach((l: any) => {
      console.log(`  ${l.businessName}: ${l.email}`)
    })
    return { validated: 0, valid: 0, risky: 0, invalid: 0 }
  }

  let validated = 0
  let valid = 0
  let risky = 0
  let invalid = 0

  for (const lead of withEmail) {
    console.log(`  Validating: ${lead.email} ...`)

    try {
      const result = await validateEmail(lead.email!)

      db.update(schema.leads)
        .set({
          emailStatus: result.status,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(schema.leads.id, lead.id))
        .run()

      validated++
      if (result.status === 'valid') {
        valid++
        console.log(`    -> valid`)
      } else if (result.status === 'risky') {
        risky++
        console.log(`    -> risky (${result.reason})`)
      } else {
        invalid++
        console.log(`    -> invalid (${result.reason})`)
      }
    } catch (err: any) {
      db.update(schema.leads)
        .set({
          emailStatus: 'risky',
          updatedAt: new Date().toISOString(),
        })
        .where(eq(schema.leads.id, lead.id))
        .run()

      validated++
      risky++
      console.log(`    -> error, marked risky: ${err.message}`)
    }
  }

  return { validated, valid, risky, invalid }
}

function printSummary(db: ReturnType<typeof drizzle>) {
  const allLeads = db.select().from(schema.leads).all()

  console.log('\n=== FINAL SUMMARY ===')
  console.log(`Total leads: ${allLeads.length}`)

  const withEmail = allLeads.filter((l: any) => l.email)
  const enriched = allLeads.filter((l: any) => l.enrichedAt)
  const valid = allLeads.filter((l: any) => l.emailStatus === 'valid')
  const risky = allLeads.filter((l: any) => l.emailStatus === 'risky')
  const invalid = allLeads.filter((l: any) => l.emailStatus === 'invalid')
  const pending = allLeads.filter((l: any) => l.emailStatus === 'pending' && l.email)
  const noEmail = allLeads.filter((l: any) => !l.email)

  console.log(`Enriched: ${enriched.length}`)
  console.log(`With email: ${withEmail.length}`)
  console.log(`  Valid: ${valid.length}`)
  console.log(`  Risky: ${risky.length}`)
  console.log(`  Invalid: ${invalid.length}`)
  console.log(`  Pending: ${pending.length}`)
  console.log(`No email: ${noEmail.length}`)

  const contactable = allLeads.filter((l: any) =>
    l.email && (l.emailStatus === 'valid' || l.emailStatus === 'risky')
  )
  console.log(`\nContactable (valid+risky email): ${contactable.length}`)

  console.log('\n--- Contactable leads ---')
  for (const l of contactable) {
    console.log(`  [${l.emailStatus}] ${l.businessName} — ${l.email} (${l.priorityTier})`)
  }

  console.log('\n--- Leads without email ---')
  for (const l of noEmail) {
    console.log(`  ${l.businessName} — ${l.enrichmentError ?? 'not enriched'} [${l.priorityTier}]`)
  }
}

async function main() {
  const { dryRun, skipEnrich, skipValidate, csvPath } = parseArgs()

  console.log('=== HVAC/Austin Lead Enrichment Pipeline ===')
  console.log(`Mode: ${dryRun ? 'DRY RUN' : 'LIVE'}`)
  console.log(`CSV: ${csvPath}`)

  const sqlite = new Database(DB_PATH, { create: true })
  sqlite.exec('PRAGMA journal_mode = WAL;')
  sqlite.exec('PRAGMA foreign_keys = ON;')
  const db = drizzle(sqlite, { schema })

  const csvLeads = parseCsv(csvPath)
  console.log(`\nCSV leads loaded: ${csvLeads.length}`)

  const { imported, skipped } = await importLeads(db, csvLeads)
  console.log(`Imported: ${imported}, Skipped (duplicates): ${skipped}`)

  let enrichResult = { processed: 0, found: 0, errors: [] as string[] }
  if (!skipEnrich) {
    console.log('\n--- Running Email Enrichment ---')
    enrichResult = await enrichLeads(db, dryRun)
    console.log(`\nEnrichment complete: ${enrichResult.processed} processed, ${enrichResult.found} emails found`)
    if (enrichResult.errors.length > 0) {
      console.log(`Errors: ${enrichResult.errors.length}`)
      enrichResult.errors.forEach((e) => console.log(`  ${e}`))
    }
  } else {
    console.log('\n--- Skipping Email Enrichment ---')
  }

  let validateResult = { validated: 0, valid: 0, risky: 0, invalid: 0 }
  if (!skipValidate) {
    console.log('\n--- Running Email Validation ---')
    validateResult = await validateLeads(db, dryRun)
    console.log(`\nValidation complete: ${validateResult.validated} validated`)
    console.log(`  Valid: ${validateResult.valid}`)
    console.log(`  Risky: ${validateResult.risky}`)
    console.log(`  Invalid: ${validateResult.invalid}`)
  } else {
    console.log('\n--- Skipping Email Validation ---')
  }

  printSummary(db)
  sqlite.close()
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
