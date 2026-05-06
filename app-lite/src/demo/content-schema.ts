// ─── Content Schema ──────────────────────────────────────────
// Defines the shape of content.json that drives the Astro template.
// The AI content pipeline generates this from lead data.

export interface DemoContent {
  business: {
    name: string
    tagline: string
    phone: string
    email: string
    address: string
    city: string
    state: string
    hours: string
  }
  hero: {
    headline: string
    subheadline: string
    cta_text: string
    cta_action: 'phone' | 'email' | 'link'
    background_image?: string
  }
  services: Array<{
    name: string
    description: string
    icon: string
  }>
  testimonials: Array<{
    text: string
    author: string
    rating: number
  }>
  about: {
    headline: string
    body: string
    stats: Array<{
      value: string
      label: string
    }>
  }
  faq: Array<{
    question: string
    answer: string
  }>
  brand: {
    primary_color: string
    accent_color: string
    dark_color: string
    light_bg: string
    font_heading: string
    font_body: string
  }
  seo: {
    title: string
    description: string
  }
  cta: {
    primary_text: string
    primary_action: string
    secondary_text: string
    secondary_action: string
  }
  service_areas: string[]
}

// ─── Icon mapping for common niches ────────────────────────
export const NICHE_ICONS: Record<string, string[]> = {
  hvac: ['wrench', 'plus-circle', 'flame', 'shield-check', 'wind', 'building'],
  plumber: ['droplet', 'wrench', 'shield-check', 'plus-circle', 'building', 'flame'],
  salon: ['shield-check', 'plus-circle', 'wrench', 'wind', 'building', 'flame'],
  gym: ['shield-check', 'plus-circle', 'flame', 'wrench', 'building', 'wind'],
  dental: ['shield-check', 'plus-circle', 'wrench', 'building', 'wind', 'flame'],
  default: ['wrench', 'plus-circle', 'shield-check', 'building', 'wind', 'flame'],
}

// ─── Brand color presets by niche ──────────────────────────
export const NICHE_COLORS: Record<string, { primary: string; accent: string; dark: string }> = {
  hvac: { primary: '#0077B6', accent: '#00B4D8', dark: '#023E8A' },
  plumber: { primary: '#2563EB', accent: '#3B82F6', dark: '#1E40AF' },
  salon: { primary: '#9333EA', accent: '#A855F7', dark: '#6B21A8' },
  gym: { primary: '#DC2626', accent: '#EF4444', dark: '#991B1B' },
  dental: { primary: '#0D9488', accent: '#14B8A6', dark: '#065F46' },
  default: { primary: '#2563EB', accent: '#0EA5E9', dark: '#1E3A5F' },
}

// ─── Validation ─────────────────────────────────────────────
export function validateContent(content: unknown): content is DemoContent {
  if (!content || typeof content !== 'object') return false
  const c = content as Record<string, unknown>
  return (
    typeof c.business === 'object' &&
    typeof c.hero === 'object' &&
    Array.isArray(c.services) &&
    Array.isArray(c.testimonials) &&
    typeof c.about === 'object' &&
    Array.isArray(c.faq) &&
    typeof c.brand === 'object' &&
    typeof c.seo === 'object' &&
    typeof c.cta === 'object' &&
    Array.isArray(c.service_areas)
  )
}

// ─── Data isolation check ───────────────────────────────────
// Ensures no cross-client content contamination.
export function checkDataIsolation(content: DemoContent, leadBusinessName: string): {
  passed: boolean
  issues: string[]
} {
  const issues: string[] = []
  const name = content.business.name.toLowerCase()
  const leadName = leadBusinessName.toLowerCase()

  // Check the business name in content matches the lead
  if (!name.includes(leadName.split(' ')[0]) && !leadName.includes(name.split(' ')[0])) {
    // Fuzzy: at least the first word of one should appear in the other
    issues.push(`Business name mismatch: content has "${content.business.name}", lead is "${leadBusinessName}"`)
  }

  // Check for placeholder/template content that wasn't swapped
  const placeholders = ['[BUSINESS_NAME]', '[CITY]', '[PHONE]', 'Lorem ipsum', 'example.com']
  const allText = JSON.stringify(content).toLowerCase()
  for (const ph of placeholders) {
    if (allText.includes(ph.toLowerCase())) {
      issues.push(`Placeholder content found: "${ph}"`)
    }
  }

  // Check phone is valid format
  const phoneDigits = content.business.phone.replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    issues.push(`Phone number looks invalid: "${content.business.phone}"`)
  }

  return { passed: issues.length === 0, issues }
}

// ─── Slug generator ─────────────────────────────────────────
export function generateSlug(businessName: string, city: string): string {
  const raw = `${businessName}-${city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50)
  return raw
}
