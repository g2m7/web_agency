import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { dirname, resolve } from 'path'

interface CsvRow {
  business_name: string
  niche: string
  city: string
  website: string
  email: string
  phone: string
  rating: string
  review_count: string
  source: string
  notes: string
}

function parseArgs(): { input: string; niche: string; city: string; out: string } {
  const args = process.argv.slice(2)
  const get = (flag: string): string | undefined => {
    const idx = args.indexOf(flag)
    return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : undefined
  }

  const input = get('--input')
  const niche = get('--niche')
  const city = get('--city')
  if (!input || !niche || !city) {
    console.error('Usage: bun scripts/generate-outreach-packet.ts --input <csv> --niche <niche> --city <city> [--out path]')
    process.exit(1)
  }

  const today = new Date().toISOString().slice(0, 10)
  return {
    input,
    niche,
    city,
    out: get('--out') ?? `../outreach/outreach-packet-${today}.md`,
  }
}

function parseCsv(content: string): CsvRow[] {
  const lines = content.trim().split('\n')
  if (lines.length < 2) return []
  const headers = lines[0].split(',')
  return lines.slice(1).map((line) => {
    const values: string[] = []
    let current = ''
    let inQuotes = false
    for (const ch of line) {
      if (ch === '"') {
        inQuotes = !inQuotes
      } else if (ch === ',' && !inQuotes) {
        values.push(current)
        current = ''
      } else {
        current += ch
      }
    }
    values.push(current)

    const row: any = {}
    headers.forEach((h, i) => {
      row[h.trim()] = (values[i] ?? '').trim()
    })
    return row as CsvRow
  })
}

function extractFirstName(_businessName: string): string | null {
  return null
}

const NICHE_ANGLES: Record<string, { subject: string; body: (name: string, city: string) => string }> = {
  hvac: {
    subject: "{{business_name}} — quick website note",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while looking at HVAC companies in ${city}.

Your site doesn't make emergency service or fast phone booking clear on mobile. That's likely costing calls when homeowners need help quickly.

I can show you a cleaner version with your own business info.

Want me to send it over?`,
  },
  'pool-services': {
    subject: "{{business_name}} — quick site note",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while looking at pool companies in ${city}.

Your site doesn't show your service area or a way to request a quote on mobile — that's probably costing you calls during pool season.

I can show you a version that fixes that with your own business info.

Want me to send it over?`,
  },
  'pool cleaning': {
    subject: "{{business_name}} — quick site note",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while looking at pool companies in ${city}.

Your site doesn't show your service area or a way to request a quote on mobile — that's probably costing you calls during pool season.

I can show you a version that fixes that with your own business info.

Want me to send it over?`,
  },
  'auto-detailing': {
    subject: "Quick note about {{business_name}}",
    body: (name, city) =>
`Hi ${name},

Came across {{business_name}} while researching detailers in ${city}.

Your site loads slowly and the before/after gallery doesn't show on phones. That's the kind of thing that makes people tap the next result instead.

I built a cleaner version using your actual business info.

Want to see it?`,
  },
  'auto detailing': {
    subject: "Quick note about {{business_name}}",
    body: (name, city) =>
`Hi ${name},

Came across {{business_name}} while researching detailers in ${city}.

Your site loads slowly and the before/after gallery doesn't show on phones. That's the kind of thing that makes people tap the next result instead.

I built a cleaner version using your actual business info.

Want to see it?`,
  },
  chiropractor: {
    subject: "{{business_name}} — website thought",
    body: (name, city) =>
`Hi ${name},

Noticed {{business_name}} while looking at chiropractors in ${city}.

Your site doesn't have online booking or a clear first-visit CTA — patients searching on their phone are likely bouncing.

I put together a version with your info that fixes that.

Worth a look?`,
  },
  'dog-grooming': {
    subject: "Quick note for {{business_name}}",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while checking groomers in ${city}.

Your site doesn't show pricing or an easy way to book on mobile. Pet owners searching in a hurry will call whoever makes it easiest.

I made a version with your business info that adds those.

Want me to send it over?`,
  },
  'dog grooming': {
    subject: "Quick note for {{business_name}}",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while checking groomers in ${city}.

Your site doesn't show pricing or an easy way to book on mobile. Pet owners searching in a hurry will call whoever makes it easiest.

I made a version with your business info that adds those.

Want me to send it over?`,
  },
  'pet groomer': {
    subject: "Quick note for {{business_name}}",
    body: (name, city) =>
`Hi ${name},

Found {{business_name}} while checking groomers in ${city}.

Your site doesn't show pricing or an easy way to book on mobile. Pet owners searching in a hurry will call whoever makes it easiest.

I made a version with your business info that adds those.

Want me to send it over?`,
  },
}

const GENERIC_TEMPLATE = {
  subject: "Quick note about {{business_name}}'s website",
  body: (name: string, city: string) =>
`Hi ${name},

Found {{business_name}} while looking at businesses in ${city}.

One thing stood out: the site doesn't load well on mobile or make it easy to contact you. That's likely costing you calls from people searching on their phone.

I can show you a cleaner version built with your own business info.

Want me to send it over?`,
}

const FOOTER = `---
{{sender_name}}
{{sender_physical_address}}
Reply "stop" to unsubscribe from emails like this.`

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

function generateDraft(row: CsvRow, niche: string, city: string): { subject: string; body: string; wordCount: number; passed: boolean; violations: string[] } {
  const template = NICHE_ANGLES[niche.toLowerCase()] ?? GENERIC_TEMPLATE
  const extractedName = extractFirstName(row.business_name)
  const greeting = extractedName ? extractedName : 'there'
  const leadCity = row.city || city

  const subject = template.subject.replace('{{business_name}}', row.business_name)
  const body = template
    .body(greeting, leadCity)
    .replace(/\{\{business_name\}\}/g, row.business_name)

  const fullBody = body + '\n\n' + FOOTER
  const wordsBeforeFooter = countWords(body)

  const violations: string[] = []
  if (fullBody.includes('http://') || fullBody.includes('https://')) violations.push('contains link')
  if (/\$\d+/.test(fullBody)) violations.push('contains pricing')
  if (/demo/.test(fullBody.toLowerCase()) && !fullBody.includes('demo link')) violations.push('mentions demo')
  if (wordsBeforeFooter > 80) violations.push(`exceeds 80 words (${wordsBeforeFooter})`)
  if (!row.email || !row.email.trim()) violations.push('no email on file')

  return {
    subject,
    body: fullBody,
    wordCount: wordsBeforeFooter,
    passed: violations.length === 0,
    violations,
  }
}

const { input, niche, city, out } = parseArgs()

const csvContent = readFileSync(resolve(input), 'utf-8')
const rows = parseCsv(csvContent)

if (rows.length === 0) {
  console.error('No rows found in CSV.')
  process.exit(1)
}

const today = new Date().toISOString().slice(0, 10)
const drafts: Array<{ row: CsvRow; draft: ReturnType<typeof generateDraft> }> = []

for (const row of rows) {
  const draft = generateDraft(row, niche, city)
  drafts.push({ row, draft })
}

let md = `# Outreach Packet — ${niche} / ${city}

**Date:** ${today}
**Niche:** ${niche}
**City:** ${city}
**Leads:** ${drafts.length}
**Generated by:** app-lite/scripts/generate-outreach-packet.ts

---

`

for (let i = 0; i < drafts.length; i++) {
  const { row, draft } = drafts[i]
  md += `## ${i + 1}. ${row.business_name}

**Email:** ${row.email || '(no email)'}
**Website:** ${row.website || '(no website)'}
**Phone:** ${row.phone || '(no phone)'}
**Notes:** ${row.notes || '-'}
**Compliance check:** ${draft.passed ? 'PASS' : 'REVIEW'}
${draft.violations.length > 0 ? `**Issues:** ${draft.violations.join(', ')}` : ''}
**Word count:** ${draft.wordCount}

### Subject

${draft.subject}

### Body

${draft.body}

### Reviewer Decision

- [ ] Approved as-is
- [ ] Approved with edits (note below)
- [ ] Skip

Reviewer notes: _______________

---

`
}

md += `## Compliance Checklist

- [ ] All emails are hook-only (no demo link, no pricing, no guarantees)
- [ ] All emails under 80 words before footer
- [ ] All emails include opt-out/footer placeholder
- [ ] No unauthorized discounts or free months offered
- [ ] No revenue, SEO, or lead-volume guarantees
- [ ] Sender identity is truthful
- [ ] Physical address placeholder present in footer
- [ ] CAN-SPAM footer included in every draft

---

## Batch Summary

| # | Business | Email | Compliance | Words | Issues |
|---|----------|-------|------------|-------|--------|
`

for (let i = 0; i < drafts.length; i++) {
  const { row, draft } = drafts[i]
  md += `| ${i + 1} | ${row.business_name} | ${row.email || '—'} | ${draft.passed ? 'PASS' : 'REVIEW'} | ${draft.wordCount} | ${draft.violations.join(', ') || '—'} |\n`
}

md += `
---
*This packet is for human review only. Do not send any email without reviewer approval.*
`

const outDir = dirname(resolve(out))
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
writeFileSync(resolve(out), md, 'utf-8')

const passed = drafts.filter((d) => d.draft.passed).length
const needsReview = drafts.length - passed
console.log(`Leads processed: ${drafts.length}`)
console.log(`Compliance passed: ${passed}`)
console.log(`Needs review: ${needsReview}`)
console.log(`Output: ${out}`)
