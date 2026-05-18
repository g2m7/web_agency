import { Database } from 'bun:sqlite'

function parseArgs(): { niche: string; cities: string[]; cityLabel: string; limit: number; out: string } {
  const args = process.argv.slice(2)
  const get = (flag: string): string | undefined => {
    const idx = args.indexOf(flag)
    return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : undefined
  }

  const niche = get('--niche')
  const cityArg = get('--city')
  if (!niche || !cityArg) {
    console.error('Usage: bun scripts/export-lead-shortlist.ts --niche <niche> --city <city[,city2]> [--limit 20] [--out path]')
    process.exit(1)
  }

  const cities = cityArg.split(',').map((city) => city.trim()).filter(Boolean)
  const today = new Date().toISOString().slice(0, 10)
  return {
    niche,
    cities,
    cityLabel: cities.join(', '),
    limit: parseInt(get('--limit') ?? '20', 10),
    out: get('--out') ?? `../outreach/lead-shortlist-${today}.csv`,
  }
}

function normalize(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim()
}

interface LeadRow {
  business_name: string
  niche: string
  city: string
  state: string
  website_url: string | null
  email: string | null
  phone: string | null
  rating: number | null
  review_count: number | null
  source: string | null
  audit_data: string | null
}

function scoreLead(row: LeadRow): number {
  let s = 0
  if (row.email && row.email.trim()) s += 3
  if (row.website_url && row.website_url.trim()) s += 2
  if (row.phone && row.phone.trim()) s += 1
  if (row.business_name && row.business_name.trim()) s += 1
  return s
}

function csvEscape(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n')) {
    return '"' + val.replace(/"/g, '""') + '"'
  }
  return val
}

const { niche, cities, cityLabel, limit, out } = parseArgs()

const db = new Database('./data/agency.db', { readonly: true })

const placeholders = cities.map(() => '?').join(',')
const rows = db
  .query(
    `SELECT business_name, niche, city, state, website_url, email, phone,
            audit_data, source
     FROM leads
     WHERE niche = ? AND city IN (${placeholders})`
  )
  .all(niche, ...cities) as LeadRow[]

db.close()

console.log(`Scanned: ${rows.length} leads for ${niche} / ${cityLabel}`)

const seenNames = new Set<string>()
const seenSites = new Set<string>()
let duplicates = 0

const scored = rows.map((row) => ({ ...row, _score: scoreLead(row) }))
scored.sort((a, b) => b._score - a._score)

const deduped: LeadRow[] = []

for (const row of scored) {
  const normName = normalize(row.business_name ?? '')
  const normSite = (row.website_url ?? '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '')

  if (seenNames.has(normName) || (normSite && seenSites.has(normSite))) {
    duplicates++
    continue
  }

  seenNames.add(normName)
  if (normSite) seenSites.add(normSite)

  deduped.push(row)
}

const exported = deduped.slice(0, limit)
const missingEmail = exported.filter((row) => !row.email || !row.email.trim()).length

const header = 'business_name,niche,city,website,email,phone,rating,review_count,source,notes'
const csvLines = exported.map((row) => {
  const notes =
    !row.email || !row.email.trim() ? 'no email' : ''
  return [
    csvEscape(row.business_name ?? ''),
    csvEscape(row.niche ?? ''),
    csvEscape(row.city ?? ''),
    csvEscape(row.website_url ?? ''),
    csvEscape(row.email ?? ''),
    csvEscape(row.phone ?? ''),
    '',
    '',
    csvEscape(row.source ?? ''),
    csvEscape(notes),
  ].join(',')
})

const csv = [header, ...csvLines].join('\n')

const path = require('path')
const fs = require('fs')
const dir = path.dirname(path.resolve(out))
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true })
}
require('fs').writeFileSync(out, csv, 'utf-8')

console.log(`Exported: ${exported.length}`)
console.log(`Duplicates removed: ${duplicates}`)
console.log(`Missing email: ${missingEmail} (of ${exported.length} exported)`)
console.log(`Output: ${out}`)
