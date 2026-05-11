import { Database } from 'bun:sqlite'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import * as schema from '../src/db/schema'
import { eq } from 'drizzle-orm'

function parseArgs(): {
  starterUrl: string
  growthUrl: string
  proUrl: string
  dryRun: boolean
} {
  const args = process.argv.slice(2)
  const get = (flag: string): string | undefined => {
    const idx = args.indexOf(flag)
    return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : undefined
  }

  const starterUrl = get('--starter-url')
  const growthUrl = get('--growth-url')
  const proUrl = get('--pro-url')

  if (!starterUrl || !growthUrl || !proUrl) {
    console.error(
      'Usage: bun scripts/set-checkout-links.ts --starter-url <url> --growth-url <url> --pro-url <url> [--dry-run]'
    )
    process.exit(1)
  }

  return {
    starterUrl,
    growthUrl,
    proUrl,
    dryRun: args.includes('--dry-run'),
  }
}

function validateUrl(url: string, label: string): void {
  if (!url.trim()) {
    console.error(`ERROR: ${label} URL is empty.`)
    process.exit(1)
  }

  if (!url.startsWith('https://')) {
    console.error(`ERROR: ${label} URL must be HTTPS. Got: ${url}`)
    process.exit(1)
  }

  const placeholders = ['example.com', 'placeholder', 'TODO', 'xxx', 'your-domain']
  for (const p of placeholders) {
    if (url.toLowerCase().includes(p.toLowerCase())) {
      console.error(`ERROR: ${label} URL looks like a placeholder ("${p}" found).`)
      process.exit(1)
    }
  }
}

const { starterUrl, growthUrl, proUrl, dryRun } = parseArgs()

validateUrl(starterUrl, 'Starter')
validateUrl(growthUrl, 'Growth')
validateUrl(proUrl, 'Pro')

const links = {
  starter: starterUrl,
  growth: growthUrl,
  pro: proUrl,
}

console.log(`Mode: ${dryRun ? 'DRY RUN (no changes)' : 'LIVE'}`)
console.log(`Starter: ${starterUrl.slice(0, 30)}...`)
console.log(`Growth:  ${growthUrl.slice(0, 30)}...`)
console.log(`Pro:     ${proUrl.slice(0, 30)}...`)

const sqlite = new Database('./data/agency.db')
const db = drizzle(sqlite, { schema })

const existing = db
  .select({
    checkoutLinks: schema.systemConfig.checkoutLinks,
    dodoCheckoutLinks: schema.systemConfig.dodoCheckoutLinks,
  })
  .from(schema.systemConfig)
  .where(eq(schema.systemConfig.id, 1))
  .all()

const beforeNew = (existing[0]?.checkoutLinks as any) ?? {}
const beforeOld = (existing[0]?.dodoCheckoutLinks as any) ?? {}
const effective = Object.keys(beforeNew).length > 0 ? beforeNew : beforeOld
const beforeKeys = effective && typeof effective === 'object' ? Object.keys(effective) : []

console.log(`\nBefore: ${beforeKeys.length} keys present (${beforeKeys.join(', ') || 'empty'})`)

if (dryRun) {
  console.log('\nDry run — no changes made.')
  console.log('Would set keys: ' + Object.keys(links).join(', '))
  sqlite.close()
  process.exit(0)
}

db.update(schema.systemConfig)
  .set({
    checkoutLinks: links as any,
    updatedAt: new Date().toISOString(),
  })
  .where(eq(schema.systemConfig.id, 1))
  .run()

const after = db
  .select({ checkoutLinks: schema.systemConfig.checkoutLinks })
  .from(schema.systemConfig)
  .where(eq(schema.systemConfig.id, 1))
  .all()

const afterKeys = after[0]?.checkoutLinks ? Object.keys(after[0].checkoutLinks as any) : []
console.log(`\nAfter: ${afterKeys.length} keys present (${afterKeys.join(', ')})`)
console.log('Checkout links updated successfully.')

sqlite.close()
