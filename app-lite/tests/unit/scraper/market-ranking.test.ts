import { describe, expect, it } from 'vitest'
import { getMarketCitySeeds, getMarketNicheSeeds } from '../../../src/data/market-universe'
import { rankMarketPair } from '../../../src/scraper/market-ranking'

describe('market universe seeds', () => {
  it('builds a broad niche universe', () => {
    const niches = getMarketNicheSeeds()
    expect(niches.length).toBeGreaterThanOrEqual(150)
    expect(niches.find((n) => n.name === 'hvac')?.templateStatus).toBe('available')
    expect(niches.find((n) => n.name === 'pool services')?.hookStatus).toBe('available')
  })

  it('builds tier 1 and tier 2 city seeds without tier 3 cities', () => {
    const cities = getMarketCitySeeds()
    expect(cities.length).toBeGreaterThanOrEqual(100)
    expect(cities.every((city) => city.tier === 1 || city.tier === 2)).toBe(true)
    expect(cities.some((city) => city.city === 'Austin' && city.state === 'TX')).toBe(true)
  })
})

describe('rankMarketPair', () => {
  it('adds template bonus without approving the pair', () => {
    const hvac = getMarketNicheSeeds().find((n) => n.name === 'hvac')!
    const city = getMarketCitySeeds().find((c) => c.city === 'Round Rock' && c.state === 'TX')!
    const result = rankMarketPair({ niche: hvac, city })

    expect(result.templateBonus).toBeGreaterThan(0)
    expect(result.totalScore).toBeGreaterThan(0)
    expect(result.mapsCount).toBeGreaterThan(0)
  })

  it('penalizes high-risk niches', () => {
    const city = getMarketCitySeeds().find((c) => c.city === 'Round Rock' && c.state === 'TX')!
    const lowRisk = getMarketNicheSeeds().find((n) => n.name === 'auto detailing')!
    const highRisk = getMarketNicheSeeds().find((n) => n.name === 'urgent care')!

    const lowRiskScore = rankMarketPair({ niche: lowRisk, city })
    const highRiskScore = rankMarketPair({ niche: highRisk, city })

    expect(highRiskScore.riskPenalty).toBeGreaterThan(lowRiskScore.riskPenalty)
  })
})

