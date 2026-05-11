import type { MarketCitySeed, MarketNicheSeed, Signal } from '../data/market-universe'
import { scoreNichePair } from './niche-scorer'

export interface RankedPairInput {
  niche: Pick<MarketNicheSeed, 'revenueEstimate' | 'vertical' | 'franchiseRisk' | 'complianceRisk' | 'templateStatus' | 'hookStatus' | 'urgency' | 'repeatNeed'>
  city: Pick<MarketCitySeed, 'tier' | 'population' | 'growthSignal' | 'businessDensitySignal' | 'competitionBias'>
}

export interface RankedPairResult {
  mapsCount: number
  reviewVelocity: number
  adCount: number
  agencyPages: number
  weakSitePct: number
  contactablePct: number
  economicSignal: 'growth' | 'flat' | 'shrinking'
  demandScore: number
  competitionScore: number
  weaknessScore: number
  contactScore: number
  revenueScore: number
  templateBonus: number
  riskPenalty: number
  totalScore: number
}

const VERTICAL_DENSITY: Record<string, number> = {
  home_services: 1.0,
  property: 0.85,
  auto: 0.85,
  pets: 0.65,
  health: 0.8,
  education: 0.55,
  events: 0.55,
  personal_care: 0.9,
  food: 0.9,
  professional: 0.75,
}

const VERTICAL_WEAKNESS: Record<string, number> = {
  home_services: 58,
  property: 56,
  auto: 52,
  pets: 48,
  health: 36,
  education: 44,
  events: 50,
  personal_care: 46,
  food: 38,
  professional: 40,
}

const VERTICAL_COMPETITION: Record<string, number> = {
  home_services: 5,
  property: 4,
  auto: 4,
  pets: 2,
  health: 4,
  education: 2,
  events: 3,
  personal_care: 2,
  food: 3,
  professional: 4,
}

function riskValue(signal: Signal | string | null | undefined): number {
  if (signal === 'high') return 3
  if (signal === 'moderate') return 1
  return 0
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function densityMultiplier(signal: Signal | string | null | undefined): number {
  if (signal === 'high') return 1.15
  if (signal === 'low') return 0.75
  return 1
}

function competitionPenalty(signal: Signal | string | null | undefined): number {
  if (signal === 'high') return 3
  if (signal === 'low') return -1
  return 1
}

export function rankMarketPair(input: RankedPairInput): RankedPairResult {
  const densityBase = input.city.population >= 500000 ? 42 : input.city.population >= 250000 ? 32 : input.city.population >= 100000 ? 24 : 16
  const mapsCount = Math.round(clamp(
    densityBase * (VERTICAL_DENSITY[input.niche.vertical] ?? 0.7) * densityMultiplier(input.city.businessDensitySignal),
    5,
    60,
  ))
  const reviewVelocity = Math.round(clamp(mapsCount / 7 + (input.city.growthSignal === 'growth' ? 2 : 0), 1, 10))

  const baseCompetition = VERTICAL_COMPETITION[input.niche.vertical] ?? 3
  const adCount = clamp(Math.round(baseCompetition / 2 + competitionPenalty(input.city.competitionBias)), 0, 8)
  const agencyPages = clamp(Math.round(baseCompetition / 2 + (input.city.tier === 1 ? 2 : 0)), 0, 8)

  const weakSitePct = clamp(
    (VERTICAL_WEAKNESS[input.niche.vertical] ?? 45)
      + (input.city.tier === 2 ? 5 : -3)
      - riskValue(input.niche.franchiseRisk) * 4,
    15,
    80,
  )
  const contactablePct = clamp(
    58
      + (input.city.tier === 2 ? 6 : 0)
      + (input.niche.repeatNeed === 'recurring' ? 4 : 0)
      - riskValue(input.niche.franchiseRisk) * 5
      - riskValue(input.niche.complianceRisk) * 3,
    25,
    90,
  )

  const baseScores = scoreNichePair({
    mapsCount,
    reviewVelocity,
    adCount,
    agencyPages,
    weakSitePct,
    contactablePct,
    economicSignal: input.city.growthSignal,
    revenueEstimate: input.niche.revenueEstimate,
  })

  const templateBonus = (input.niche.templateStatus === 'available' ? 3 : input.niche.templateStatus === 'planned' ? 1 : 0)
    + (input.niche.hookStatus === 'available' ? 2 : input.niche.hookStatus === 'planned' ? 1 : 0)
  const riskPenalty = riskValue(input.niche.franchiseRisk) * 3 + riskValue(input.niche.complianceRisk) * 3
  const totalScore = clamp(baseScores.totalScore + templateBonus - riskPenalty, 0, 100)

  return {
    mapsCount,
    reviewVelocity,
    adCount,
    agencyPages,
    weakSitePct,
    contactablePct,
    economicSignal: input.city.growthSignal,
    ...baseScores,
    templateBonus,
    riskPenalty,
    totalScore,
  }
}

