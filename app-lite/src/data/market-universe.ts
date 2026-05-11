import { NICHE_LIBRARY, type NicheEntry } from './niche-library'
import { US_CITIES, type CityEntry } from './us-cities'

export type RevenueEstimate = 'high' | 'moderate' | 'low' | 'very_low'
export type Signal = 'high' | 'moderate' | 'low'
export type GrowthSignal = 'growth' | 'flat' | 'shrinking'
export type TemplateStatus = 'none' | 'planned' | 'available'

export interface MarketNicheSeed {
  id: string
  name: string
  vertical: string
  searchTerms: string[]
  revenueEstimate: RevenueEstimate
  ticketSize: Signal
  repeatNeed: 'recurring' | 'occasional' | 'emergency' | 'one_time'
  urgency: Signal
  ownerOperatedFit: Signal
  franchiseRisk: Signal
  complianceRisk: Signal
  templateStatus: TemplateStatus
  hookStatus: TemplateStatus
  status: 'active' | 'parked'
  notes: string
}

export interface MarketCitySeed {
  id: string
  city: string
  state: string
  tier: 1 | 2
  population: number
  populationBand: string
  growthSignal: GrowthSignal
  region: CityEntry['region']
  businessDensitySignal: Signal
  competitionBias: Signal
  timezone: string
  status: 'active'
  notes: string
}

type ExtraNiche = {
  name: string
  vertical: string
  searchTerms?: string[]
  revenueEstimate?: RevenueEstimate
  ticketSize?: Signal
  repeatNeed?: MarketNicheSeed['repeatNeed']
  urgency?: Signal
  ownerOperatedFit?: Signal
  franchiseRisk?: Signal
  complianceRisk?: Signal
  templateStatus?: TemplateStatus
  hookStatus?: TemplateStatus
  notes?: string
}

const TEMPLATE_READY = new Set(['hvac', 'pool services', 'auto detailing', 'dog grooming', 'chiropractor'])

const EXTRA_NICHES: ExtraNiche[] = [
  { name: 'solar installation', vertical: 'home_services', revenueEstimate: 'high', ticketSize: 'high', urgency: 'moderate' },
  { name: 'gutter cleaning', vertical: 'home_services', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'gutter installation', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'pressure washing', vertical: 'home_services', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'carpet cleaning', vertical: 'home_services', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'tile and grout cleaning', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'chimney sweep', vertical: 'home_services', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'home inspection', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'mold remediation', vertical: 'home_services', revenueEstimate: 'high', urgency: 'high' },
  { name: 'water damage restoration', vertical: 'home_services', revenueEstimate: 'high', urgency: 'high', franchiseRisk: 'high' },
  { name: 'fire damage restoration', vertical: 'home_services', revenueEstimate: 'high', urgency: 'high', franchiseRisk: 'high' },
  { name: 'home security installer', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'smart home installer', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'window replacement', vertical: 'home_services', revenueEstimate: 'high' },
  { name: 'door installation', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'kitchen remodeling', vertical: 'home_services', revenueEstimate: 'high' },
  { name: 'bathroom remodeling', vertical: 'home_services', revenueEstimate: 'high' },
  { name: 'general contractor', vertical: 'home_services', revenueEstimate: 'high' },
  { name: 'handyman', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'drywall contractor', vertical: 'home_services', revenueEstimate: 'moderate' },
  { name: 'concrete contractor', vertical: 'property', revenueEstimate: 'high' },
  { name: 'asphalt paving', vertical: 'property', revenueEstimate: 'high' },
  { name: 'driveway sealing', vertical: 'property', revenueEstimate: 'moderate' },
  { name: 'irrigation repair', vertical: 'property', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'sprinkler installation', vertical: 'property', revenueEstimate: 'moderate' },
  { name: 'snow removal', vertical: 'property', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'holiday lighting', vertical: 'property', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'land surveyor', vertical: 'property', revenueEstimate: 'high' },
  { name: 'property management', vertical: 'property', revenueEstimate: 'high', repeatNeed: 'recurring' },
  { name: 'mobile car wash', vertical: 'auto', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'ceramic coating', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'paint protection film', vertical: 'auto', revenueEstimate: 'high' },
  { name: 'window tinting', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'truck repair', vertical: 'auto', revenueEstimate: 'high' },
  { name: 'rv repair', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'boat repair', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'motorcycle repair', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'tire shop', vertical: 'auto', revenueEstimate: 'moderate', franchiseRisk: 'high' },
  { name: 'transmission repair', vertical: 'auto', revenueEstimate: 'high' },
  { name: 'brake repair', vertical: 'auto', revenueEstimate: 'moderate' },
  { name: 'oil change shop', vertical: 'auto', revenueEstimate: 'moderate', franchiseRisk: 'high' },
  { name: 'dog daycare', vertical: 'pets', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'pet sitting', vertical: 'pets', revenueEstimate: 'low' },
  { name: 'mobile vet', vertical: 'pets', revenueEstimate: 'high' },
  { name: 'equine veterinarian', vertical: 'pets', revenueEstimate: 'high' },
  { name: 'pet waste removal', vertical: 'pets', revenueEstimate: 'low', repeatNeed: 'recurring' },
  { name: 'orthodontist', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'pediatric dentist', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'urgent care', vertical: 'health', revenueEstimate: 'high', franchiseRisk: 'high', complianceRisk: 'high' },
  { name: 'optometrist', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'dermatology clinic', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'high' },
  { name: 'podiatrist', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'speech therapy', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'occupational therapy', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'mental health counselor', vertical: 'health', revenueEstimate: 'moderate', complianceRisk: 'high' },
  { name: 'nutritionist', vertical: 'health', revenueEstimate: 'moderate', complianceRisk: 'moderate' },
  { name: 'pilates studio', vertical: 'health', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'yoga studio', vertical: 'health', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'personal trainer', vertical: 'health', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'crossfit gym', vertical: 'health', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'swim school', vertical: 'education', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'driving school', vertical: 'education', revenueEstimate: 'moderate' },
  { name: 'preschool', vertical: 'education', revenueEstimate: 'moderate', repeatNeed: 'recurring', complianceRisk: 'moderate' },
  { name: 'daycare', vertical: 'education', revenueEstimate: 'moderate', repeatNeed: 'recurring', complianceRisk: 'moderate' },
  { name: 'art classes', vertical: 'education', revenueEstimate: 'low' },
  { name: 'coding bootcamp', vertical: 'education', revenueEstimate: 'moderate' },
  { name: 'language school', vertical: 'education', revenueEstimate: 'moderate' },
  { name: 'party rentals', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'bounce house rental', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'tent rental', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'photo booth rental', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'wedding planner', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'event planner', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'bridal shop', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'makeup artist', vertical: 'personal_care', revenueEstimate: 'moderate' },
  { name: 'esthetician', vertical: 'personal_care', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'waxing studio', vertical: 'personal_care', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'tanning salon', vertical: 'personal_care', revenueEstimate: 'low', repeatNeed: 'recurring' },
  { name: 'body piercing', vertical: 'personal_care', revenueEstimate: 'moderate' },
  { name: 'permanent makeup', vertical: 'personal_care', revenueEstimate: 'moderate' },
  { name: 'personal stylist', vertical: 'personal_care', revenueEstimate: 'low' },
  { name: 'meal prep service', vertical: 'food', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'private chef', vertical: 'food', revenueEstimate: 'moderate' },
  { name: 'ice cream shop', vertical: 'food', revenueEstimate: 'low', franchiseRisk: 'moderate' },
  { name: 'brewery', vertical: 'food', revenueEstimate: 'moderate' },
  { name: 'winery', vertical: 'food', revenueEstimate: 'moderate' },
  { name: 'butcher shop', vertical: 'food', revenueEstimate: 'moderate' },
  { name: 'seafood market', vertical: 'food', revenueEstimate: 'moderate' },
  { name: 'tax preparation', vertical: 'professional', revenueEstimate: 'moderate', franchiseRisk: 'high' },
  { name: 'bookkeeping', vertical: 'professional', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'financial advisor', vertical: 'professional', revenueEstimate: 'high', complianceRisk: 'high' },
  { name: 'mortgage broker', vertical: 'professional', revenueEstimate: 'high', complianceRisk: 'moderate' },
  { name: 'business consultant', vertical: 'professional', revenueEstimate: 'high' },
  { name: 'hr consultant', vertical: 'professional', revenueEstimate: 'moderate' },
  { name: 'recruiting agency', vertical: 'professional', revenueEstimate: 'high' },
  { name: 'staffing agency', vertical: 'professional', revenueEstimate: 'high' },
  { name: 'architect', vertical: 'professional', revenueEstimate: 'high' },
  { name: 'interior designer', vertical: 'professional', revenueEstimate: 'high' },
  { name: 'sign shop', vertical: 'professional', revenueEstimate: 'moderate' },
  { name: 'commercial cleaning', vertical: 'professional', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'laundromat', vertical: 'professional', revenueEstimate: 'moderate', repeatNeed: 'recurring' },
  { name: 'dry cleaner', vertical: 'professional', revenueEstimate: 'moderate' },
  { name: 'self storage', vertical: 'property', revenueEstimate: 'high', franchiseRisk: 'high' },
  { name: 'mobile storage', vertical: 'property', revenueEstimate: 'moderate', franchiseRisk: 'high' },
  { name: 'dumpster rental', vertical: 'property', revenueEstimate: 'moderate' },
  { name: 'portable toilet rental', vertical: 'events', revenueEstimate: 'moderate' },
  { name: 'bail bonds', vertical: 'professional', revenueEstimate: 'moderate', complianceRisk: 'high' },
  { name: 'funeral home', vertical: 'professional', revenueEstimate: 'moderate', complianceRisk: 'moderate' },
  { name: 'senior home care', vertical: 'health', revenueEstimate: 'high', repeatNeed: 'recurring', complianceRisk: 'high' },
  { name: 'assisted living', vertical: 'health', revenueEstimate: 'high', complianceRisk: 'high', franchiseRisk: 'moderate' },
]

export function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function normalizeRisk(franchiseRisk: NicheEntry['franchiseRisk']): Signal {
  return franchiseRisk ? 'high' : 'low'
}

function inferTicketSize(revenueEstimate: RevenueEstimate): Signal {
  if (revenueEstimate === 'high') return 'high'
  if (revenueEstimate === 'very_low') return 'low'
  return 'moderate'
}

function inferRepeatNeed(vertical: string): MarketNicheSeed['repeatNeed'] {
  if (['pets', 'health', 'personal_care', 'property'].includes(vertical)) return 'recurring'
  if (vertical === 'home_services') return 'occasional'
  return 'occasional'
}

function inferTimezone(state: string): string {
  if (['CA', 'NV', 'OR', 'WA'].includes(state)) return 'America/Los_Angeles'
  if (['AZ', 'CO', 'ID', 'MT', 'NM', 'UT', 'WY'].includes(state)) return 'America/Denver'
  if (['AL', 'AR', 'IA', 'IL', 'IN', 'KS', 'KY', 'LA', 'MN', 'MO', 'MS', 'ND', 'NE', 'OK', 'SD', 'TN', 'TX', 'WI'].includes(state)) {
    return 'America/Chicago'
  }
  return 'America/New_York'
}

function populationBand(population: number): string {
  if (population >= 750000) return '750k+'
  if (population >= 500000) return '500k-750k'
  if (population >= 250000) return '250k-500k'
  if (population >= 100000) return '100k-250k'
  return '50k-100k'
}

function densitySignal(city: CityEntry): Signal {
  if (city.population >= 250000) return 'high'
  if (city.population >= 100000) return 'moderate'
  return 'low'
}

function competitionBias(city: CityEntry): Signal {
  if (city.tier === 1 && city.population >= 500000) return 'high'
  if (city.tier === 1) return 'moderate'
  return 'low'
}

function growthSignal(city: CityEntry): GrowthSignal {
  if (['southwest', 'southeast', 'northwest'].includes(city.region)) return 'growth'
  return 'flat'
}

export function getMarketNicheSeeds(): MarketNicheSeed[] {
  const merged = new Map<string, MarketNicheSeed>()

  for (const niche of NICHE_LIBRARY) {
    const templateStatus = TEMPLATE_READY.has(niche.name) ? 'available' : 'none'
    merged.set(niche.name, {
      id: `niche-${slugify(niche.name)}`,
      name: niche.name,
      vertical: niche.vertical,
      searchTerms: niche.searchTerms,
      revenueEstimate: niche.revenueEstimate,
      ticketSize: inferTicketSize(niche.revenueEstimate),
      repeatNeed: inferRepeatNeed(niche.vertical),
      urgency: niche.revenueEstimate === 'high' ? 'high' : 'moderate',
      ownerOperatedFit: 'high',
      franchiseRisk: normalizeRisk(niche.franchiseRisk),
      complianceRisk: niche.vertical === 'health' || niche.vertical === 'professional' ? 'moderate' : 'low',
      templateStatus,
      hookStatus: templateStatus,
      status: 'active',
      notes: 'Seeded from existing niche library',
    })
  }

  for (const niche of EXTRA_NICHES) {
    const name = niche.name.toLowerCase()
    const revenueEstimate = niche.revenueEstimate ?? 'moderate'
    const templateStatus = niche.templateStatus ?? (TEMPLATE_READY.has(name) ? 'available' : 'none')
    merged.set(name, {
      id: `niche-${slugify(name)}`,
      name,
      vertical: niche.vertical,
      searchTerms: niche.searchTerms ?? [name],
      revenueEstimate,
      ticketSize: niche.ticketSize ?? inferTicketSize(revenueEstimate),
      repeatNeed: niche.repeatNeed ?? inferRepeatNeed(niche.vertical),
      urgency: niche.urgency ?? 'moderate',
      ownerOperatedFit: niche.ownerOperatedFit ?? 'high',
      franchiseRisk: niche.franchiseRisk ?? 'low',
      complianceRisk: niche.complianceRisk ?? 'low',
      templateStatus,
      hookStatus: niche.hookStatus ?? templateStatus,
      status: 'active',
      notes: niche.notes ?? 'Seeded from expanded market universe',
    })
  }

  return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name))
}

export function getMarketCitySeeds(): MarketCitySeed[] {
  const seen = new Map<string, MarketCitySeed>()

  for (const city of US_CITIES.filter((entry) => entry.tier === 1 || entry.tier === 2)) {
    const key = `${city.city},${city.state}`.toLowerCase()
    if (seen.has(key)) continue

    seen.set(key, {
      id: `city-${city.state.toLowerCase()}-${slugify(city.city)}`,
      city: city.city,
      state: city.state,
      tier: city.tier as 1 | 2,
      population: city.population,
      populationBand: populationBand(city.population),
      growthSignal: growthSignal(city),
      region: city.region,
      businessDensitySignal: densitySignal(city),
      competitionBias: competitionBias(city),
      timezone: inferTimezone(city.state),
      status: 'active',
      notes: 'Seeded from US city library',
    })
  }

  return [...seen.values()].sort((a, b) => a.tier - b.tier || b.population - a.population)
}
