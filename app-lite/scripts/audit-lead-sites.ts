import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname, resolve } from 'path'

interface CsvRow {
  business_name: string
  niche: string
  city: string
  website: string
  email: string
  phone: string
  source: string
  notes: string
}

interface AuditResult {
  row: CsvRow
  finalUrl: string
  status: string
  loadMs: number
  bytes: number
  title: string
  weakSignals: string[]
  fitRisks: string[]
  weakScore: number
  candidateScore: number
  recommendation: 'PASS' | 'REVIEW' | 'SKIP'
}

function parseArgs(): { input: string; out: string; format: 'csv' | 'md' } {
  const args = process.argv.slice(2)
  const get = (flag: string): string | undefined => {
    const idx = args.indexOf(flag)
    return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : undefined
  }

  const input = get('--input')
  if (!input) {
    console.error('Usage: bun scripts/audit-lead-sites.ts --input <csv> [--out path] [--format csv|md]')
    process.exit(1)
  }

  const today = new Date().toISOString().slice(0, 10)
  const format = (get('--format') ?? 'md') as 'csv' | 'md'

  return {
    input,
    format,
    out: get('--out') ?? `../outreach/site-audit-${today}.${format}`,
  }
}

function parseCsv(content: string): CsvRow[] {
  const lines = content.trim().split(/\r?\n/)
  if (lines.length < 2) return []
  const headers = splitCsvLine(lines[0]!)
  return lines.slice(1).map((line) => {
    const values = splitCsvLine(line)
    const row: Record<string, string> = {}
    headers.forEach((header, i) => {
      row[header.trim()] = values[i]?.trim() ?? ''
    })
    return row as unknown as CsvRow
  })
}

function splitCsvLine(line: string): string[] {
  const values: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    const next = line[i + 1]

    if (ch === '"' && inQuotes && next === '"') {
      current += '"'
      i++
    } else if (ch === '"') {
      inQuotes = !inQuotes
    } else if (ch === ',' && !inQuotes) {
      values.push(current)
      current = ''
    } else {
      current += ch
    }
  }

  values.push(current)
  return values
}

function csvEscape(value: string | number): string {
  const str = String(value ?? '')
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`
  return str
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return match ? stripTags(match[1]!).slice(0, 120) : ''
}

function includesAny(text: string, terms: string[]): boolean {
  const lower = text.toLowerCase()
  return terms.some((term) => lower.includes(term))
}

function isLargeBrand(row: CsvRow, text: string): boolean {
  const combined = `${row.business_name} ${row.website} ${text}`.toLowerCase()
  return includesAny(combined, [
    'service experts',
    'goettl',
    'radiant plumbing',
    'abc home & commercial',
    'locations nationwide',
    'serving customers nationwide',
    'franchise',
  ])
}

async function fetchSite(url: string): Promise<{ html: string; finalUrl: string; status: string; loadMs: number }> {
  let normalized = url.trim()
  if (!normalized) return { html: '', finalUrl: '', status: 'missing_website', loadMs: 0 }
  if (!/^https?:\/\//i.test(normalized)) normalized = `https://${normalized}`

  const started = Date.now()
  try {
    const res = await fetch(normalized, {
      redirect: 'follow',
      signal: AbortSignal.timeout(15_000),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    })
    const html = await res.text()
    return {
      html,
      finalUrl: res.url,
      status: String(res.status),
      loadMs: Date.now() - started,
    }
  } catch (err: any) {
    return {
      html: '',
      finalUrl: normalized,
      status: err?.name === 'TimeoutError' ? 'timeout' : 'fetch_error',
      loadMs: Date.now() - started,
    }
  }
}

async function auditRow(row: CsvRow): Promise<AuditResult> {
  const { html, finalUrl, status, loadMs } = await fetchSite(row.website)
  const text = stripTags(html)
  const weakSignals: string[] = []
  const fitRisks: string[] = []

  if (!row.website) weakSignals.push('no website')
  if (status !== '200') weakSignals.push(`site status ${status}`)
  if (row.website.startsWith('http://')) weakSignals.push('http-only listing')
  if (/facebook\.com/i.test(row.website)) weakSignals.push('facebook page instead of owned site')
  if (html && !/<meta[^>]+name=["']viewport["']/i.test(html)) weakSignals.push('no mobile viewport tag')
  if (html && !/<form[\s>]/i.test(html)) weakSignals.push('no visible form in homepage html')
  if (html && !/tel:/i.test(html) && !/\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}/.test(text)) weakSignals.push('phone not obvious in html')
  if (html && !includesAny(text, ['emergency', '24/7', 'same day', 'schedule', 'book', 'request service', 'free estimate'])) {
    weakSignals.push('weak emergency or booking language')
  }
  if (html && text.length < 1500) weakSignals.push('thin homepage content')
  if (loadMs > 4000) weakSignals.push('slow homepage fetch')

  if (!row.email) fitRisks.push('no email; phone fallback only')
  if (isLargeBrand(row, text)) fitRisks.push('large brand or franchise signal')
  if (includesAny(row.business_name, ['marketing agency', 'digital marketing'])) fitRisks.push('agency-like business')

  let weakScore = weakSignals.length * 8
  if (weakSignals.includes('facebook page instead of owned site')) weakScore += 20
  if (status === 'timeout' || status === 'fetch_error') weakScore += 15
  if (loadMs > 7000) weakScore += 8

  let candidateScore = weakScore
  if (row.email) candidateScore += 25
  else if (row.phone) candidateScore += 8
  if (fitRisks.includes('large brand or franchise signal')) candidateScore -= 25
  if (status === 'missing_website') candidateScore -= 15

  const recommendation: AuditResult['recommendation'] =
    row.email && status === '200' && candidateScore >= 35 && !fitRisks.includes('large brand or franchise signal')
      ? 'PASS'
      : candidateScore >= 30
        ? 'REVIEW'
        : 'SKIP'

  return {
    row,
    finalUrl,
    status,
    loadMs,
    bytes: html.length,
    title: extractTitle(html),
    weakSignals,
    fitRisks,
    weakScore,
    candidateScore,
    recommendation,
  }
}

function toMarkdown(results: AuditResult[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const ranked = [...results].sort((a, b) => b.candidateScore - a.candidateScore)
  const niches = Array.from(new Set(ranked.map((r) => r.row.niche).filter(Boolean))).sort().join(', ') || 'leads'
  const cities = Array.from(new Set(ranked.map((r) => r.row.city).filter(Boolean))).sort().join(', ') || 'selected cities'
  const counts = ranked.reduce<Record<string, number>>((acc, r) => {
    acc[r.recommendation] = (acc[r.recommendation] ?? 0) + 1
    return acc
  }, {})

  let md = `# Site Audit - ${niches} / ${cities}\n\n`
  md += `**Date:** ${today}\n`
  md += `**Leads audited:** ${ranked.length}\n`
  md += `**PASS:** ${counts.PASS ?? 0} | **REVIEW:** ${counts.REVIEW ?? 0} | **SKIP:** ${counts.SKIP ?? 0}\n\n`
  md += `## Selected Candidates\n\n`
  md += `| Rank | Recommendation | Business | Email | Phone | Score | Weak Signals | Fit Risks |\n`
  md += `|---|---|---|---|---|---:|---|---|\n`

  ranked.forEach((r, idx) => {
    md += `| ${idx + 1} | ${r.recommendation} | ${r.row.business_name} | ${r.row.email || '-'} | ${r.row.phone || '-'} | ${r.candidateScore} | ${r.weakSignals.join('; ') || '-'} | ${r.fitRisks.join('; ') || '-'} |\n`
  })

  md += `\n## Notes\n\n`
  md += `- PASS means contactable by email and visibly weak enough for the hook-email motion.\n`
  md += `- REVIEW means usable only after human approval or phone/SMS fallback.\n`
  md += `- SKIP means poor first-batch fit, usually because the site is not weak enough, the company looks too large, or the lead is not contactable.\n`
  md += `- This is a heuristic audit from fetched homepage HTML, not a legal or deliverability review.\n`

  return md
}

function toCsv(results: AuditResult[]): string {
  const header = [
    'recommendation',
    'candidate_score',
    'weak_score',
    'business_name',
    'email',
    'phone',
    'website',
    'final_url',
    'status',
    'load_ms',
    'bytes',
    'title',
    'weak_signals',
    'fit_risks',
  ].join(',')

  const lines = results
    .sort((a, b) => b.candidateScore - a.candidateScore)
    .map((r) =>
      [
        r.recommendation,
        r.candidateScore,
        r.weakScore,
        r.row.business_name,
        r.row.email,
        r.row.phone,
        r.row.website,
        r.finalUrl,
        r.status,
        r.loadMs,
        r.bytes,
        r.title,
        r.weakSignals.join('; '),
        r.fitRisks.join('; '),
      ].map(csvEscape).join(','),
    )

  return [header, ...lines].join('\n')
}

const { input, out, format } = parseArgs()
const rows = parseCsv(readFileSync(resolve(input), 'utf-8'))
const results: AuditResult[] = []

for (const row of rows) {
  results.push(await auditRow(row))
}

const output = format === 'csv' ? toCsv(results) : toMarkdown(results)
const outDir = dirname(resolve(out))
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
writeFileSync(resolve(out), output, 'utf-8')

const counts = results.reduce<Record<string, number>>((acc, r) => {
  acc[r.recommendation] = (acc[r.recommendation] ?? 0) + 1
  return acc
}, {})
console.log(`Audited: ${results.length}`)
console.log(`PASS: ${counts.PASS ?? 0}`)
console.log(`REVIEW: ${counts.REVIEW ?? 0}`)
console.log(`SKIP: ${counts.SKIP ?? 0}`)
console.log(`Output: ${out}`)
