import { Database } from 'bun:sqlite'
import { initializeDatabase } from '../src/db/migrate'
import { rankMarketPair } from '../src/scraper/market-ranking'

type NicheRow = {
  id: string
  name: string
  vertical: string
  revenue_estimate: 'high' | 'moderate' | 'low' | 'very_low'
  franchise_risk: 'high' | 'moderate' | 'low'
  compliance_risk: 'high' | 'moderate' | 'low'
  template_status: 'none' | 'planned' | 'available'
  hook_status: 'none' | 'planned' | 'available'
  urgency: 'high' | 'moderate' | 'low'
  repeat_need: 'recurring' | 'occasional' | 'emergency' | 'one_time'
}

type CityRow = {
  id: string
  city: string
  state: string
  tier: 1 | 2
  population: number
  growth_signal: 'growth' | 'flat' | 'shrinking'
  business_density_signal: 'high' | 'moderate' | 'low'
  competition_bias: 'high' | 'moderate' | 'low'
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag)
}

function getArg(name: string): string | undefined {
  const idx = process.argv.indexOf(name)
  return idx === -1 ? undefined : process.argv[idx + 1]
}

function csvEscape(value: unknown): string {
  const str = String(value ?? '')
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`
  return str
}

await initializeDatabase()

const dbPath = process.env.DATABASE_PATH ?? './data/agency.db'
const db = new Database(dbPath)
const dryRun = hasFlag('--dry-run')
const exportCsv = hasFlag('--export')
const nicheLimit = Number(getArg('--limit-niches') ?? 0)
const cityLimit = Number(getArg('--limit-cities') ?? 0)

const nichesSql = `SELECT * FROM niches WHERE status = 'active' ORDER BY name${nicheLimit > 0 ? ` LIMIT ${nicheLimit}` : ''}`
const citiesSql = `SELECT * FROM cities WHERE status = 'active' AND tier IN (1, 2) ORDER BY tier ASC, population DESC${cityLimit > 0 ? ` LIMIT ${cityLimit}` : ''}`
const niches = db.query(nichesSql).all() as NicheRow[]
const cities = db.query(citiesSql).all() as CityRow[]

if (niches.length === 0 || cities.length === 0) {
  console.error('No active niches or cities found. Run: bun scripts/seed-market-universe.ts')
  db.close()
  process.exit(1)
}

const totalPairs = niches.length * cities.length

if (dryRun) {
  console.log(`Dry run: would generate/rank ${totalPairs} pairs from ${niches.length} niches x ${cities.length} cities`)
  db.close()
  process.exit(0)
}

const upsertPair = db.prepare(`
  INSERT INTO niche_city_pairs (
    id, niche_id, city_id, pair_key, niche, city, state, maps_count, review_velocity,
    ad_count, agency_pages, weak_site_pct, contactable_pct, economic_signal,
    revenue_estimate, template_status, hook_status, demand_score, competition_score,
    weakness_score, contact_score, revenue_score, template_bonus, risk_penalty,
    total_score, status, notes, evaluated_at, updated_at
  )
  VALUES (
    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
    'ranked', 'Cheap universe ranking; not validated for outreach', datetime('now'), datetime('now')
  )
  ON CONFLICT(pair_key) DO UPDATE SET
    maps_count = excluded.maps_count,
    review_velocity = excluded.review_velocity,
    ad_count = excluded.ad_count,
    agency_pages = excluded.agency_pages,
    weak_site_pct = excluded.weak_site_pct,
    contactable_pct = excluded.contactable_pct,
    economic_signal = excluded.economic_signal,
    revenue_estimate = excluded.revenue_estimate,
    template_status = excluded.template_status,
    hook_status = excluded.hook_status,
    demand_score = excluded.demand_score,
    competition_score = excluded.competition_score,
    weakness_score = excluded.weakness_score,
    contact_score = excluded.contact_score,
    revenue_score = excluded.revenue_score,
    template_bonus = excluded.template_bonus,
    risk_penalty = excluded.risk_penalty,
    total_score = excluded.total_score,
    status = CASE
      WHEN niche_city_pairs.status IN ('approved', 'validated') THEN niche_city_pairs.status
      ELSE 'ranked'
    END,
    notes = CASE
      WHEN niche_city_pairs.status IN ('approved', 'validated') THEN niche_city_pairs.notes
      ELSE excluded.notes
    END,
    evaluated_at = datetime('now'),
    updated_at = datetime('now')
`)

let processed = 0
const generate = db.transaction(() => {
  for (const niche of niches) {
    for (const city of cities) {
      const pairKey = `${niche.id}:${city.id}`
      const rank = rankMarketPair({
        niche: {
          revenueEstimate: niche.revenue_estimate,
          vertical: niche.vertical,
          franchiseRisk: niche.franchise_risk,
          complianceRisk: niche.compliance_risk,
          templateStatus: niche.template_status,
          hookStatus: niche.hook_status,
          urgency: niche.urgency,
          repeatNeed: niche.repeat_need,
        },
        city: {
          tier: city.tier,
          population: city.population,
          growthSignal: city.growth_signal,
          businessDensitySignal: city.business_density_signal,
          competitionBias: city.competition_bias,
        },
      })

      upsertPair.run(
        `pair-${pairKey.replace(/[^a-zA-Z0-9-]/g, '-')}`,
        niche.id,
        city.id,
        pairKey,
        niche.name,
        city.city,
        city.state,
        rank.mapsCount,
        rank.reviewVelocity,
        rank.adCount,
        rank.agencyPages,
        rank.weakSitePct,
        rank.contactablePct,
        rank.economicSignal,
        niche.revenue_estimate,
        niche.template_status,
        niche.hook_status,
        rank.demandScore,
        rank.competitionScore,
        rank.weaknessScore,
        rank.contactScore,
        rank.revenueScore,
        rank.templateBonus,
        rank.riskPenalty,
        rank.totalScore,
      )
      processed++
    }
  }
})

generate()

console.log(`Generated/ranked ${processed} niche-city pairs`)

if (exportCsv) {
  const rows = db.query(`
    SELECT city, state, niche, maps_count, review_velocity, ad_count, agency_pages,
      weak_site_pct, contactable_pct, economic_signal, demand_score, competition_score,
      weakness_score, contact_score, revenue_score, template_bonus, risk_penalty,
      total_score, status, sprint_start, sprint_reply_rate, sprint_result, notes, evaluated_at
    FROM niche_city_pairs
    ORDER BY total_score DESC, template_bonus DESC, city ASC, niche ASC
  `).all() as Record<string, unknown>[]

  const header = [
    'city', 'state', 'niche', 'maps_count', 'review_velocity', 'ad_count', 'agency_pages',
    'weak_site_pct', 'contactable_pct', 'economic_signal', 'demand_score', 'competition_score',
    'weakness_score', 'contact_score', 'revenue_score', 'template_bonus', 'risk_penalty',
    'total_score', 'status', 'sprint_start', 'sprint_reply_rate', 'sprint_result', 'notes', 'evaluated_date',
  ]
  const lines = [
    header.join(','),
    ...rows.map((row) => header.map((col) => csvEscape(col === 'evaluated_date' ? row.evaluated_at : row[col])).join(',')),
  ]
  const out = '../data/niche-city-scorecard.csv'
  await Bun.write(out, `${lines.join('\n')}\n`)
  console.log(`Exported ${rows.length} rows to ${out}`)
}

const topRows = db.query(`
  SELECT niche, city, state, total_score, template_status, hook_status, status
  FROM niche_city_pairs
  ORDER BY total_score DESC, template_bonus DESC
  LIMIT 10
`).all() as Array<Record<string, unknown>>

console.table(topRows)
db.close()

