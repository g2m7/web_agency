// ─── Demo Content Generator ─────────────────────────────────
// Takes scraped lead data and generates a content.json for the Astro template.
// Two modes: AI-powered (Gemini Flash) or fallback template-based.

import {
  type DemoContent,
  NICHE_COLORS,
  NICHE_ICONS,
  validateContent,
  checkDataIsolation,
  generateSlug,
} from './content-schema'

export interface LeadData {
  businessName: string
  niche: string
  city: string
  state: string
  phone?: string | null
  email?: string | null
  websiteUrl?: string | null
  googleMapsUrl?: string | null
  address?: string
}

// ─── AI Content Generation (Gemini Flash) ───────────────────
// Cost: ~$0.01-0.03 per call with Flash

const CONTENT_PROMPT = `You are a website content writer for a local service business. Generate website content in JSON format for the following business. The content must be professional, conversion-focused, and specific to their niche and location.

BUSINESS INFO:
- Name: {{businessName}}
- Industry: {{niche}}
- City: {{city}}, {{state}}
- Phone: {{phone}}

Generate a JSON object with this EXACT structure (no markdown, no code fences, just raw JSON):
{
  "hero": {
    "headline": "compelling 5-8 word headline for this specific business type in this city",
    "subheadline": "1-2 sentence value proposition mentioning the city and what makes them reliable"
  },
  "services": [
    {"name": "Service Name", "description": "2 sentences about this specific service. Be specific to the niche."}
  ],
  "testimonials": [
    {"text": "realistic 1-2 sentence review from a happy customer", "author": "First L.", "rating": 5}
  ],
  "about": {
    "headline": "About {{businessName}}",
    "body": "2-3 sentences about the business. Mention years of experience, number of customers served, and a quality promise.",
    "stats": [
      {"value": "X+", "label": "relevant metric like Homes Served or Clients Helped"},
      {"value": "X+", "label": "Years Experience"},
      {"value": "4.9★", "label": "Google Rating"},
      {"value": "24/7", "label": "relevant availability metric"}
    ]
  },
  "faq": [
    {"question": "common question for this niche", "answer": "helpful 1-2 sentence answer"}
  ],
  "seo": {
    "title": "{{businessName}} — [Main Service] in {{city}}, {{state}}",
    "description": "SEO meta description under 160 chars mentioning business name, main service, and city"
  }
}

RULES:
- Generate exactly 6 services relevant to the {{niche}} industry
- Generate exactly 3 testimonials with realistic first names
- Generate exactly 5 FAQ items common for {{niche}} businesses
- Stats should have realistic but impressive numbers
- All content must reference {{city}} naturally
- Do NOT use placeholder brackets in the output
- Return ONLY valid JSON, no extra text`

export async function generateContentWithAI(lead: LeadData): Promise<DemoContent> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.log('[demo] No GEMINI_API_KEY set, falling back to template generation')
    return generateContentFromTemplate(lead)
  }

  const prompt = CONTENT_PROMPT
    .replace(/{{businessName}}/g, lead.businessName)
    .replace(/{{niche}}/g, lead.niche)
    .replace(/{{city}}/g, lead.city)
    .replace(/{{state}}/g, lead.state)
    .replace(/{{phone}}/g, lead.phone || '(555) 000-0000')

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
          },
        }),
        signal: AbortSignal.timeout(30_000),
      }
    )

    if (!response.ok) {
      const errText = await response.text()
      throw new Error(`Gemini API error ${response.status}: ${errText.slice(0, 200)}`)
    }

    const result = await response.json()
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) throw new Error('Empty response from Gemini')

    const aiContent = JSON.parse(text)

    // Merge AI-generated partial content with the full schema
    return assembleContent(lead, aiContent)
  } catch (error) {
    console.error('[demo] AI generation failed, using template fallback:', error)
    return generateContentFromTemplate(lead)
  }
}

// ─── Template Fallback (zero API cost) ──────────────────────
// Produces acceptable content using niche-specific templates.

export function generateContentFromTemplate(lead: LeadData): DemoContent {
  const { businessName, niche, city, state, phone, email } = lead
  const colors = NICHE_COLORS[niche] || NICHE_COLORS.default
  const icons = NICHE_ICONS[niche] || NICHE_ICONS.default

  const nicheLabel = niche.charAt(0).toUpperCase() + niche.slice(1)
  const serviceNames = getDefaultServices(niche)

  return {
    business: {
      name: businessName,
      tagline: `${city}'s Trusted ${nicheLabel} Professionals`,
      phone: phone || '(555) 000-0000',
      email: email || `info@${generateSlug(businessName, city)}.com`,
      address: `${city}, ${state}`,
      city,
      state,
      hours: 'Mon–Fri 8am–6pm · Sat 9am–3pm',
    },
    hero: {
      headline: `${city}'s Top-Rated ${nicheLabel} Service`,
      subheadline: `Professional, reliable ${niche} services for homes and businesses across ${city} and surrounding areas. Quality work, fair prices, every time.`,
      cta_text: 'Get a Free Quote',
      cta_action: 'phone',
    },
    services: serviceNames.map((name, i) => ({
      name,
      description: `Professional ${name.toLowerCase()} services tailored to your needs. We deliver quality results you can count on.`,
      icon: icons[i] || 'wrench',
    })),
    testimonials: [
      { text: `Best ${niche} service in ${city}. Fast, professional, and fair pricing. Highly recommend.`, author: 'Sarah M.', rating: 5 },
      { text: `They showed up on time, did excellent work, and cleaned up after. Will call again.`, author: 'James R.', rating: 5 },
      { text: `We've used them for two years now. Consistently great service and honest pricing.`, author: 'Linda K.', rating: 5 },
    ],
    about: {
      headline: `About ${businessName}`,
      body: `${businessName} has proudly served the ${city} community for years. We're committed to delivering exceptional ${niche} services with honest pricing and reliable results. Every job comes with our satisfaction guarantee.`,
      stats: [
        { value: '1,000+', label: 'Customers Served' },
        { value: '10+', label: 'Years Experience' },
        { value: '4.8★', label: 'Google Rating' },
        { value: 'Same Day', label: 'Service Available' },
      ],
    },
    faq: getDefaultFAQ(niche, businessName),
    brand: {
      primary_color: colors.primary,
      accent_color: colors.accent,
      dark_color: colors.dark,
      light_bg: '#F8FAFC',
      font_heading: 'Inter',
      font_body: 'Inter',
    },
    seo: {
      title: `${businessName} — ${nicheLabel} Services in ${city}, ${state}`,
      description: `Professional ${niche} services in ${city}, ${state}. ${businessName} offers fast, reliable service with honest pricing. Call today for a free estimate.`,
    },
    cta: {
      primary_text: 'Schedule Service',
      primary_action: phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '#contact',
      secondary_text: 'Get a Free Quote',
      secondary_action: '#contact',
    },
    service_areas: getSurroundingAreas(city),
  }
}

// ─── Assemble: merge AI partial + lead data into full schema ─

function assembleContent(lead: LeadData, aiContent: any): DemoContent {
  const colors = NICHE_COLORS[lead.niche] || NICHE_COLORS.default
  const icons = NICHE_ICONS[lead.niche] || NICHE_ICONS.default
  const phone = lead.phone || '(555) 000-0000'

  // Add icons to AI-generated services
  const services = (aiContent.services || []).map((s: any, i: number) => ({
    ...s,
    icon: s.icon || icons[i] || 'wrench',
  }))

  return {
    business: {
      name: lead.businessName,
      tagline: `${lead.city}'s Trusted ${lead.niche.charAt(0).toUpperCase() + lead.niche.slice(1)} Professionals`,
      phone,
      email: lead.email || `info@${generateSlug(lead.businessName, lead.city)}.com`,
      address: lead.address || `${lead.city}, ${lead.state}`,
      city: lead.city,
      state: lead.state,
      hours: 'Mon–Fri 8am–6pm · Sat 9am–3pm',
    },
    hero: aiContent.hero || {
      headline: `${lead.city}'s Top-Rated Service`,
      subheadline: `Professional service for homes and businesses across ${lead.city}.`,
      cta_text: 'Get a Free Quote',
      cta_action: 'phone' as const,
    },
    services,
    testimonials: aiContent.testimonials || [],
    about: aiContent.about || { headline: `About ${lead.businessName}`, body: '', stats: [] },
    faq: aiContent.faq || [],
    brand: {
      primary_color: colors.primary,
      accent_color: colors.accent,
      dark_color: colors.dark,
      light_bg: '#F8FAFC',
      font_heading: 'Inter',
      font_body: 'Inter',
    },
    seo: aiContent.seo || {
      title: `${lead.businessName} — ${lead.city}, ${lead.state}`,
      description: `Professional services in ${lead.city}, ${lead.state}.`,
    },
    cta: {
      primary_text: 'Schedule Service',
      primary_action: phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '#contact',
      secondary_text: 'Get a Free Quote',
      secondary_action: '#contact',
    },
    service_areas: getSurroundingAreas(lead.city),
  }
}

// ─── Helpers ─────────────────────────────────────────────────

function getDefaultServices(niche: string): string[] {
  const map: Record<string, string[]> = {
    hvac: ['AC Repair', 'AC Installation', 'Heating Service', 'Preventive Maintenance', 'Indoor Air Quality', 'Commercial HVAC'],
    plumber: ['Emergency Plumbing', 'Drain Cleaning', 'Water Heater Service', 'Pipe Repair', 'Bathroom Remodeling', 'Commercial Plumbing'],
    salon: ['Haircuts & Styling', 'Color & Highlights', 'Treatments & Conditioning', 'Bridal & Special Events', 'Men\'s Grooming', 'Extensions'],
    gym: ['Personal Training', 'Group Classes', 'Weight Training', 'Cardio & HIIT', 'Yoga & Flexibility', 'Nutrition Coaching'],
    dental: ['General Dentistry', 'Cosmetic Dentistry', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Emergency Dental Care'],
  }
  return map[niche] || ['Service 1', 'Service 2', 'Service 3', 'Service 4', 'Service 5', 'Service 6']
}

function getDefaultFAQ(niche: string, businessName: string): Array<{ question: string; answer: string }> {
  return [
    { question: 'How quickly can you come out?', answer: `We offer same-day service for most calls. Contact ${businessName} today for availability.` },
    { question: 'Do you offer free estimates?', answer: 'Yes. All estimates are free with no obligation.' },
    { question: 'Are you licensed and insured?', answer: 'Absolutely. We are fully licensed, bonded, and insured.' },
    { question: 'What areas do you serve?', answer: `We serve the greater metro area and surrounding communities.` },
    { question: 'Do you offer financing?', answer: 'Yes. We offer flexible payment options for qualifying projects.' },
  ]
}

function getSurroundingAreas(city: string): string[] {
  // Returns the main city + generic surrounding area labels
  // AI-generated content should override this with real nearby cities
  return [city, `North ${city}`, `South ${city}`, `East ${city}`, `West ${city}`, 'Surrounding Areas']
}

export { validateContent, checkDataIsolation, generateSlug }
