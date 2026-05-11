import { Database } from 'bun:sqlite'
import { initializeDatabase } from '../src/db/migrate'
import { getMarketCitySeeds, getMarketNicheSeeds } from '../src/data/market-universe'

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag)
}

function getArg(name: string): string | undefined {
  const idx = process.argv.indexOf(name)
  return idx === -1 ? undefined : process.argv[idx + 1]
}

await initializeDatabase()

const dbPath = process.env.DATABASE_PATH ?? './data/agency.db'
const db = new Database(dbPath)
const dryRun = hasFlag('--dry-run')
const nicheLimit = Number(getArg('--limit-niches') ?? 0)
const cityLimit = Number(getArg('--limit-cities') ?? 0)

const niches = getMarketNicheSeeds().slice(0, nicheLimit > 0 ? nicheLimit : undefined)
const cities = getMarketCitySeeds().slice(0, cityLimit > 0 ? cityLimit : undefined)

if (dryRun) {
  console.log(`Dry run: would upsert ${niches.length} niches and ${cities.length} cities`)
  console.log(`Sample niches: ${niches.slice(0, 8).map((n) => n.name).join(', ')}`)
  console.log(`Sample cities: ${cities.slice(0, 8).map((c) => `${c.city}, ${c.state}`).join('; ')}`)
  db.close()
  process.exit(0)
}

const upsertNiche = db.prepare(`
  INSERT INTO niches (
    id, name, vertical, search_terms, revenue_estimate, ticket_size, repeat_need,
    urgency, owner_operated_fit, franchise_risk, compliance_risk, template_status,
    hook_status, status, notes, updated_at
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  ON CONFLICT(name) DO UPDATE SET
    vertical = excluded.vertical,
    search_terms = excluded.search_terms,
    revenue_estimate = excluded.revenue_estimate,
    ticket_size = excluded.ticket_size,
    repeat_need = excluded.repeat_need,
    urgency = excluded.urgency,
    owner_operated_fit = excluded.owner_operated_fit,
    franchise_risk = excluded.franchise_risk,
    compliance_risk = excluded.compliance_risk,
    template_status = excluded.template_status,
    hook_status = excluded.hook_status,
    status = excluded.status,
    notes = excluded.notes,
    updated_at = datetime('now')
`)

const upsertCity = db.prepare(`
  INSERT INTO cities (
    id, city, state, tier, population, population_band, growth_signal, region,
    business_density_signal, competition_bias, timezone, status, notes, updated_at
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  ON CONFLICT(city, state) DO UPDATE SET
    tier = excluded.tier,
    population = excluded.population,
    population_band = excluded.population_band,
    growth_signal = excluded.growth_signal,
    region = excluded.region,
    business_density_signal = excluded.business_density_signal,
    competition_bias = excluded.competition_bias,
    timezone = excluded.timezone,
    status = excluded.status,
    notes = excluded.notes,
    updated_at = datetime('now')
`)

const seed = db.transaction(() => {
  for (const niche of niches) {
    upsertNiche.run(
      niche.id,
      niche.name,
      niche.vertical,
      JSON.stringify(niche.searchTerms),
      niche.revenueEstimate,
      niche.ticketSize,
      niche.repeatNeed,
      niche.urgency,
      niche.ownerOperatedFit,
      niche.franchiseRisk,
      niche.complianceRisk,
      niche.templateStatus,
      niche.hookStatus,
      niche.status,
      niche.notes,
    )
  }

  for (const city of cities) {
    upsertCity.run(
      city.id,
      city.city,
      city.state,
      city.tier,
      city.population,
      city.populationBand,
      city.growthSignal,
      city.region,
      city.businessDensitySignal,
      city.competitionBias,
      city.timezone,
      city.status,
      city.notes,
    )
  }
})

seed()

const nicheCount = db.query('SELECT COUNT(*) AS count FROM niches').get() as { count: number }
const cityCount = db.query('SELECT COUNT(*) AS count FROM cities').get() as { count: number }
console.log(`Seeded market universe: ${niches.length} niches, ${cities.length} cities`)
console.log(`Database totals: ${nicheCount.count} niches, ${cityCount.count} cities`)
db.close()

