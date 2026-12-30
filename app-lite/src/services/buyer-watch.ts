import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export interface RssFeedConfig {
  label: string
  url: string
  mode?: 'hiring' | 'buyer' | 'all'
}

export interface FacebookGroupConfig {
  name: string
  /** Facebook group slug, numeric ID, or full https://www.facebook.com/groups/... URL */
  group: string
  queries?: string[]
}

export interface BuyerWatchConfig {
  maxAgeHours: number
  redditHiringSubreddits: string[]
  redditBuyerSubreddits: string[]
  googleAlertsRssUrls: RssFeedConfig[]
  enableHackerNews: boolean
  defaultFacebookQueries: string[]
  facebookGroups: FacebookGroupConfig[]
}

export interface RawFeedPost {
  id: string
  source: string
  mode: 'hiring' | 'buyer' | 'all'
  title: string
  url: string
  body: string
  author: string
  publishedAt: string
}

export interface BuyerLeadAlert extends RawFeedPost {
  priority: 'high' | 'normal'
  matchedSignals: string[]
  snippet: string
}

export interface WatchState {
  seenIds: string[]
  lastRunAt: string | null
}

const DEFAULT_USER_AGENT = 'SarbaaBuyerWatch/1.0 (local research tool; +https://sarbaa.com)'

const FOR_HIRE_EXCLUSIONS = [
  /\[for\s*hire\]/i,
  /\bfor\s*hire\b/i,
  /\[offer\]/i,
  /\bavailable\s+for\s+(hire|work|projects)\b/i,
  /\blooking\s+for\s+(work|clients|a\s+job|remote\s+work)\b/i,
  /\bi['’]?m\s+a\s+(web\s+developer|web\s+designer|freelancer)\s+(looking|offering|available)/i,
  /\bfree\s+(website|audit|roast)\b/i,
  /\broast\s+my\b/i,
  /\bmy\s+agency\b/i,
]

const LOW_FIT_EXCLUSIONS = [
  /\b(unpaid|volunteer|equity\s+only|rev[\s-]?share|revenue\s+share|internship)\b/i,
  /\b(minecraft|roblox|fivem|discord\s+bot|telegram\s+bot|onlyfans|meme\s*coin|solana\s+token)\b/i,
  /\b(homework|assignment|school\s+project|college\s+project|essay)\b/i,
  /\$\s*([1-9]|[1-9]\d|1[0-4]\d)(?![\d,.kK])(?=\s|$|\+|\/|-)/, // under $150 fixed/tiny budget
]

const HIRING_SIGNALS = [
  /\b(?:need|seeking|looking for)\s+(?:an?\s+)?(?:flutter|mobile app|lovable|react native|full[- ]?stack)\s+(?:dev|developer|engineer)\b/i,
  /\[hiring\]/i,
  /\bhiring\b/i,
  /\blooking\s+to\s+hire\b/i,
  /\bneed\s+(a\s+)?(web\s+dev|web\s+design|developer|designer|freelancer|agency)\b/i,
  /\blooking\s+for\s+(a\s+)?(web\s+dev|web\s+design|developer|designer|freelancer|agency)\b/i,
  /\bseeking\s+(a\s+)?(web\s+dev|web\s+design|developer|designer)\b/i,
]

const WEB_TOPIC_SIGNALS: Array<{ label: string; regex: RegExp }> = [
  { label: 'mobile development', regex: /\b(flutter|react native|mobile app developer)\b/i },
  { label: 'app repair', regex: /\b(?:fix|debug|finish|rescue|repair)\b.{0,60}\b(?:app|mvp|lovable|replit|bolt\.new)\b|\b(?:app|mvp|lovable|replit|bolt\.new)\b.{0,60}\b(?:broken|crashes|bugs?|stuck|unfinished|fix)\b/i },
  { label: 'website repair', regex: /\b(?:repair|fix|debug)\b.{0,50}\b(?:site|website|checkout|contact form|booking form)\b/i },
  { label: 'landing page', regex: /\blanding\s+page(s)?\b/i },
  { label: 'website redesign', regex: /\b(website|site)\s+(redesign|rebuild|refresh|revamp|overhaul)\b/i },
  { label: 'new website', regex: /\b(new|build|create|make|need\s+a)\s+(a\s+)?(business\s+|company\s+)?(website|web\s*site|site)\b/i },
  { label: 'web designer/dev', regex: /\bweb\s*(designer|developer|dev|agency)\b/i },
  { label: 'DIY builder pain', regex: /\b(wix|squarespace|godaddy|weebly|elementor|wordpress)\b/i },
  { label: 'website conversion/speed', regex: /\b(website|site|page).{0,35}(slow|broken|not\s+converting|no\s+leads|mobile|load\s+time|conversions?)\b/i },
  { label: 'website mention', regex: /\bwebsite\b/i },
]

const BUYER_INTENT_SIGNALS: Array<{ label: string; regex: RegExp }> = [
  { label: 'looking for / need', regex: /\b(looking\s+for|need\s+a|need\s+someone|seeking|want\s+to\s+hire|anyone\s+recommend|can\s+anyone\s+recommend|recommendations?\s+for)\b/i },
  { label: 'budget / quote', regex: /\b(budget|quote|pricing|how\s+much\s+should\s+i\s+pay|paid\s+gig|\$[5-9]\d{2}|\$\d,\d{3})\b/i },
  { label: 'urgent / broken', regex: /\b(asap|urgent|this\s+week|not\s+converting|bleeding|wasting\s+ad\s+spend|broken\s+site|slow\s+mobile)\b/i },
  { label: 'service business niche', regex: /\b(remodel|contractor|interior\s+design|hvac|plumb|roofing|landscap|pool\s+service|detailing|grooming|chiropract|clinic|dental|home\s+service|local\s+business)\b/i },
]

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
}

export function stripHtml(input: string): string {
  return decodeHtmlEntities(input)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractTag(block: string, tagName: string): string {
  const match = block.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i'))
  return match ? match[1].trim() : ''
}

function extractAtomLink(block: string): string {
  const altMatch = block.match(/<link[^>]+rel=["']alternate["'][^>]+href=["']([^"']+)["'][^>]*\/?>/i)
    ?? block.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']alternate["'][^>]*\/?>/i)
  if (altMatch) return decodeHtmlEntities(altMatch[1].trim())

  const hrefMatch = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*\/?>/i)
  if (hrefMatch) return decodeHtmlEntities(hrefMatch[1].trim())

  return decodeHtmlEntities(extractTag(block, 'link'))
}

export function parseFeedXml(
  xml: string,
  source: string,
  mode: 'hiring' | 'buyer' | 'all',
): RawFeedPost[] {
  const posts: RawFeedPost[] = []

  // Atom (<entry>) — used by Reddit RSS and Google Alerts RSS
  const entryMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? []
  for (const entry of entryMatches) {
    const title = stripHtml(extractTag(entry, 'title'))
    const url = extractAtomLink(entry)
    const id = stripHtml(extractTag(entry, 'id')) || url || title
    const publishedAt =
      stripHtml(extractTag(entry, 'published')) ||
      stripHtml(extractTag(entry, 'updated')) ||
      new Date().toISOString()
    const authorBlock = extractTag(entry, 'author')
    const author = stripHtml(extractTag(authorBlock, 'name') || authorBlock)
    const rawBody = extractTag(entry, 'content') || extractTag(entry, 'summary')
    const body = stripHtml(rawBody)

    if (title && url) {
      posts.push({ id, source, mode, title, url, body, author, publishedAt })
    }
  }

  if (posts.length > 0) return posts

  // RSS 2.0 (<item>)
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? []
  for (const item of itemMatches) {
    const title = stripHtml(extractTag(item, 'title'))
    const url = decodeHtmlEntities(extractTag(item, 'link'))
    const id = stripHtml(extractTag(item, 'guid')) || url || title
    const publishedAt = stripHtml(extractTag(item, 'pubDate')) || new Date().toISOString()
    const author = stripHtml(extractTag(item, 'author') || extractTag(item, 'dc:creator'))
    const body = stripHtml(extractTag(item, 'description') || extractTag(item, 'content:encoded'))

    if (title && url) {
      posts.push({ id, source, mode, title, url, body, author, publishedAt })
    }
  }

  return posts
}

export function evaluatePost(post: RawFeedPost, maxAgeHours: number, nowMs = Date.now()): BuyerLeadAlert | null {
  const publishedMs = Date.parse(post.publishedAt)
  if (!Number.isNaN(publishedMs)) {
    const ageHours = (nowMs - publishedMs) / (1000 * 60 * 60)
    if (ageHours > maxAgeHours) return null
  }

  const combined = `${post.title}\n${post.body}`

  if (FOR_HIRE_EXCLUSIONS.some((rx) => rx.test(combined))) return null
  if (LOW_FIT_EXCLUSIONS.some((rx) => rx.test(combined))) return null

  const topicMatches = WEB_TOPIC_SIGNALS.filter((s) => s.regex.test(combined)).map((s) => s.label)
  const intentMatches = BUYER_INTENT_SIGNALS.filter((s) => s.regex.test(combined)).map((s) => s.label)
  const hasHiringTag = HIRING_SIGNALS.some((rx) => rx.test(post.title) || rx.test(post.body.slice(0, 400)))

  if (post.mode === 'hiring') {
    if (!hasHiringTag) return null
    if (topicMatches.length === 0) return null
  } else if (post.mode === 'buyer') {
    if (topicMatches.length === 0) return null
    if (intentMatches.length === 0 && !hasHiringTag) return null
  } else {
    // 'all' mode (e.g., pre-filtered Google Alerts RSS): require at least one web topic or buyer signal
    if (topicMatches.length === 0 && intentMatches.length === 0 && !hasHiringTag) return null
  }

  const matchedSignals = Array.from(
    new Set([
      ...(hasHiringTag ? ['hiring'] : []),
      ...topicMatches,
      ...intentMatches,
    ]),
  )

  const isHigh =
    (hasHiringTag && topicMatches.some((t) => t !== 'website mention')) ||
    matchedSignals.includes('service business niche') ||
    matchedSignals.includes('landing page') ||
    matchedSignals.includes('website conversion/speed') ||
    matchedSignals.includes('budget / quote')

  const snippetSource = post.body
    .replace(/submitted by\s+\/u\/\S+\s*\[link\]\s*\[comments\]/gi, '')
    .trim()
  const snippet = snippetSource.length > 220 ? `${snippetSource.slice(0, 217).trim()}...` : snippetSource

  return {
    ...post,
    priority: isHigh ? 'high' : 'normal',
    matchedSignals,
    snippet,
  }
}

export async function getRedditOAuthToken(
  clientId: string,
  clientSecret: string,
  fetchImpl: typeof fetch = fetch,
): Promise<string> {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  const res = await fetchImpl('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': DEFAULT_USER_AGENT,
    },
    body: 'grant_type=client_credentials',
  })
  if (!res.ok) {
    throw new Error(`Reddit OAuth token request failed with HTTP ${res.status}`)
  }
  const data = (await res.json()) as { access_token?: string }
  if (!data.access_token) {
    throw new Error('Reddit OAuth response missing access_token')
  }
  return data.access_token
}

export async function fetchRedditSubredditOAuth(
  subreddit: string,
  mode: 'hiring' | 'buyer',
  accessToken: string,
  fetchImpl: typeof fetch = fetch,
): Promise<RawFeedPost[]> {
  const cleanSub = subreddit.replace(/^r\//i, '').trim()
  const url = `https://oauth.reddit.com/r/${encodeURIComponent(cleanSub)}/new?limit=25&raw_json=1`
  const res = await fetchImpl(url, {
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'User-Agent': DEFAULT_USER_AGENT,
    },
  })
  if (!res.ok) {
    throw new Error(`Reddit OAuth r/${cleanSub} returned HTTP ${res.status}`)
  }
  const data = (await res.json()) as {
    data?: {
      children?: Array<{
        data?: {
          name?: string
          id?: string
          title?: string
          permalink?: string
          selftext?: string
          author?: string
          created_utc?: number
        }
      }>
    }
  }

  return (data.data?.children ?? [])
    .map((c) => c.data)
    .filter((p): p is NonNullable<typeof p> => Boolean(p?.title && p?.permalink))
    .map((p) => ({
      id: p.name ?? `t3_${p.id}`,
      source: `reddit:r/${cleanSub}`,
      mode,
      title: stripHtml(p.title ?? ''),
      url: `https://www.reddit.com${p.permalink}`,
      body: stripHtml(p.selftext ?? ''),
      author: p.author ? `u/${p.author}` : '',
      publishedAt: p.created_utc ? new Date(p.created_utc * 1000).toISOString() : new Date().toISOString(),
    }))
}

export async function fetchRedditSubredditRss(
  subreddit: string,
  mode: 'hiring' | 'buyer',
  fetchImpl: typeof fetch = fetch,
): Promise<RawFeedPost[]> {
  const cleanSub = subreddit.replace(/^r\//i, '').trim()
  const url = `https://www.reddit.com/r/${encodeURIComponent(cleanSub)}/new.rss?limit=25`
  const res = await fetchImpl(url, {
    signal: AbortSignal.timeout(10000),
    headers: {
      'User-Agent': DEFAULT_USER_AGENT,
      Accept: 'application/atom+xml, application/rss+xml, application/xml, text/xml',
    },
  })
  if (!res.ok) {
    throw new Error(`Reddit RSS r/${cleanSub} returned HTTP ${res.status}`)
  }
  const xml = await res.text()
  return parseFeedXml(xml, `reddit:r/${cleanSub}`, mode)
}

export async function fetchRssFeed(
  feed: RssFeedConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<RawFeedPost[]> {
  const res = await fetchImpl(feed.url, {
    signal: AbortSignal.timeout(10000),
    headers: {
      'User-Agent': DEFAULT_USER_AGENT,
      Accept: 'application/atom+xml, application/rss+xml, application/xml, text/xml',
    },
  })
  if (!res.ok) {
    throw new Error(`RSS "${feed.label}" returned HTTP ${res.status}`)
  }
  const xml = await res.text()
  return parseFeedXml(xml, `rss:${feed.label}`, feed.mode ?? 'all')
}

export async function fetchHackerNewsBuyerPosts(
  maxAgeHours: number,
  fetchImpl: typeof fetch = fetch,
): Promise<RawFeedPost[]> {
  const sinceSec = Math.floor((Date.now() - maxAgeHours * 3600 * 1000) / 1000)
  const queries = ['"landing page"', '"web developer"', '"web designer"', 'website', 'flutter', 'lovable', '"fix my app"', '"finish my MVP"']
  const seen = new Set<string>()
  const posts: RawFeedPost[] = []

  for (const q of queries) {
    const url =
      `https://hn.algolia.com/api/v1/search_by_date?tags=(story,ask_hn)` +
      `&query=${encodeURIComponent(q)}` +
      `&numericFilters=created_at_i>${sinceSec}&hitsPerPage=20`

    const res = await fetchImpl(url, {
      signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': DEFAULT_USER_AGENT },
    })
    if (!res.ok) {
      throw new Error(`HN Algolia API returned HTTP ${res.status}`)
    }

    const data = (await res.json()) as {
      hits?: Array<{
        objectID?: string
        title?: string
        story_text?: string | null
        author?: string
        created_at?: string
      }>
    }

    for (const h of data.hits ?? []) {
      if (!h.objectID || !h.title || seen.has(h.objectID)) continue
      seen.add(h.objectID)
      posts.push({
        id: `hn:${h.objectID}`,
        source: 'hn',
        mode: 'buyer',
        title: stripHtml(h.title),
        url: `https://news.ycombinator.com/item?id=${h.objectID}`,
        body: stripHtml(h.story_text ?? ''),
        author: h.author ?? '',
        publishedAt: h.created_at ?? new Date().toISOString(),
      })
    }
  }

  return posts
}

export function normalizeFacebookGroupBaseUrl(group: string): string {
  const trimmed = group.trim().replace(/\/+$/, '')
  if (/^https?:\/\//i.test(trimmed)) {
    const match = trimmed.match(/facebook\.com\/groups\/([^/?#]+)/i)
    if (match) return `https://www.facebook.com/groups/${match[1]}`
    return trimmed
  }
  return `https://www.facebook.com/groups/${trimmed.replace(/^groups\//i, '')}`
}

export function buildFacebookDigestMessage(config: BuyerWatchConfig): string {
  const activeGroups = config.facebookGroups.filter(
    (g) => g.group.trim() && !g.group.includes('REPLACE_WITH_'),
  )
  const defaultQueries = config.defaultFacebookQueries.length > 0
    ? config.defaultFacebookQueries
    : ['need a website', 'website designer', 'landing page']

  if (activeGroups.length === 0) {
    return [
      'Facebook Groups 5-Minute Search Digest',
      'No group IDs configured yet in app-lite/data/buyer-watch.config.json.',
      'Add your 10-15 target group URLs/IDs under "facebookGroups" to generate one-click search links.',
    ].join('\n')
  }

  const lines: string[] = ['Facebook Groups 5-Minute Search Digest (open -> sort by Most Recent):', '']
  for (const g of activeGroups) {
    const base = normalizeFacebookGroupBaseUrl(g.group)
    const queries = g.queries && g.queries.length > 0 ? g.queries : defaultQueries
    lines.push(`${g.name}:`)
    for (const q of queries) {
      lines.push(`  - "${q}": ${base}/search/?q=${encodeURIComponent(q)}`)
    }
    lines.push('')
  }
  return lines.join('\n').trim()
}

export function loadWatchState(statePath: string): WatchState {
  if (!existsSync(statePath)) return { seenIds: [], lastRunAt: null }
  try {
    const raw = JSON.parse(readFileSync(statePath, 'utf-8')) as Partial<WatchState>
    return {
      seenIds: Array.isArray(raw.seenIds) ? raw.seenIds.map(String) : [],
      lastRunAt: typeof raw.lastRunAt === 'string' ? raw.lastRunAt : null,
    }
  } catch {
    return { seenIds: [], lastRunAt: null }
  }
}

export function saveWatchState(statePath: string, state: WatchState): void {
  mkdirSync(dirname(statePath), { recursive: true })
  const trimmed: WatchState = {
    seenIds: state.seenIds.slice(-2000),
    lastRunAt: state.lastRunAt,
  }
  writeFileSync(statePath, JSON.stringify(trimmed, null, 2), 'utf-8')
}

export function formatAlertLine(alert: BuyerLeadAlert): string {
  const tag = alert.priority === 'high' ? '[HIGH]' : '[LEAD]'
  const signals = alert.matchedSignals.slice(0, 4).join(', ')
  const lines = [
    `${tag} (${alert.source}) ${alert.title}`,
    alert.url,
    `Signals: ${signals}`,
  ]
  if (alert.snippet) lines.push(alert.snippet)
  return lines.join('\n')
}

export function appendAlertsToMarkdown(markdownPath: string, alerts: BuyerLeadAlert[]): void {
  if (alerts.length === 0) return
  mkdirSync(dirname(markdownPath), { recursive: true })
  const header = existsSync(markdownPath) ? '' : '# Buyer Intent Alerts\n\n'
  const stamp = new Date().toISOString()
  const section = [
    `## ${stamp} (${alerts.length} new)`,
    '',
    ...alerts.map((a) => {
      const badge = a.priority === 'high' ? '**HIGH**' : 'NORMAL'
      const lines = [
        `- ${badge} \`${a.source}\` — [${a.title}](${a.url})`,
        `  - Signals: ${a.matchedSignals.join(', ')}`,
      ]
      if (a.snippet) lines.push(`  - ${a.snippet}`)
      return lines.join('\n')
    }),
    '',
  ].join('\n')

  const existing = existsSync(markdownPath) ? readFileSync(markdownPath, 'utf-8') : ''
  writeFileSync(markdownPath, `${header}${existing}${section}`, 'utf-8')
}

export async function sendTelegramChunks(
  text: string,
  token: string,
  chatId: string,
  fetchImpl: typeof fetch = fetch,
): Promise<number> {
  const maxLen = 3800
  const chunks: string[] = []
  let remaining = text.trim()

  while (remaining.length > maxLen) {
    let splitAt = remaining.lastIndexOf('\n\n', maxLen)
    if (splitAt < maxLen / 2) splitAt = remaining.lastIndexOf('\n', maxLen)
    if (splitAt <= 0) splitAt = maxLen
    chunks.push(remaining.slice(0, splitAt).trim())
    remaining = remaining.slice(splitAt).trim()
  }
  if (remaining.length > 0) chunks.push(remaining)

  for (const chunk of chunks) {
    const res = await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        chat_id: chatId,
        link_preview_options: { is_disabled: true },
        text: chunk,
      }),
    })
    if (!res.ok) {
      throw new Error(`Telegram sendMessage failed with HTTP ${res.status}`)
    }
  }

  return chunks.length
}

export async function pollAllSources(
  config: BuyerWatchConfig,
  options: {
    seenIds?: Set<string>
    fetchImpl?: typeof fetch
    delayMs?: number
    nowMs?: number
    redditClientId?: string
    redditClientSecret?: string
  } = {},
): Promise<{ alerts: BuyerLeadAlert[]; errors: string[]; fetchedCount: number }> {
  const fetchImpl = options.fetchImpl ?? fetch
  const delayMs = options.delayMs ?? 350
  const seen = options.seenIds ?? new Set<string>()
  const nowMs = options.nowMs ?? Date.now()
  const rawPosts: RawFeedPost[] = []
  const errors: string[] = []

  const sleep = (ms: number) => (ms > 0 ? new Promise((r) => setTimeout(r, ms)) : Promise.resolve())

  const clientId = options.redditClientId ?? process.env.REDDIT_CLIENT_ID?.trim()
  const clientSecret = options.redditClientSecret ?? process.env.REDDIT_CLIENT_SECRET?.trim()
  let redditToken: string | null = null

  if (
    clientId &&
    clientSecret &&
    (config.redditHiringSubreddits.length > 0 || config.redditBuyerSubreddits.length > 0)
  ) {
    try {
      redditToken = await getRedditOAuthToken(clientId, clientSecret, fetchImpl)
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err))
    }
  }

  const fetchRedditSub = async (sub: string, mode: 'hiring' | 'buyer') =>
    redditToken
      ? fetchRedditSubredditOAuth(sub, mode, redditToken, fetchImpl)
      : fetchRedditSubredditRss(sub, mode, fetchImpl)

  let redditRateLimited = false
  for (const sub of config.redditHiringSubreddits) {
    if (redditRateLimited) break
    try {
      rawPosts.push(...(await fetchRedditSub(sub, 'hiring')))
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      errors.push(msg)
      if (!redditToken && msg.includes('HTTP 429')) {
        redditRateLimited = true
        errors.push(
          'Reddit rate-limited anonymous RSS (429). Add free REDDIT_CLIENT_ID + REDDIT_CLIENT_SECRET to app-lite/.env (reddit.com/prefs/apps) or add Google Alerts RSS feeds in buyer-watch.config.json.',
        )
      }
    }
    await sleep(delayMs)
  }

  for (const sub of config.redditBuyerSubreddits) {
    if (redditRateLimited) break
    try {
      rawPosts.push(...(await fetchRedditSub(sub, 'buyer')))
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      errors.push(msg)
      if (!redditToken && msg.includes('HTTP 429')) {
        redditRateLimited = true
        errors.push(
          'Reddit rate-limited anonymous RSS (429). Add free REDDIT_CLIENT_ID + REDDIT_CLIENT_SECRET to app-lite/.env (reddit.com/prefs/apps) or add Google Alerts RSS feeds in buyer-watch.config.json.',
        )
      }
    }
    await sleep(delayMs)
  }

  for (const feed of config.googleAlertsRssUrls) {
    if (!feed.url || feed.url.includes('REPLACE_WITH_')) continue
    try {
      rawPosts.push(...(await fetchRssFeed(feed, fetchImpl)))
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err))
    }
    await sleep(delayMs)
  }

  if (config.enableHackerNews) {
    try {
      rawPosts.push(...(await fetchHackerNewsBuyerPosts(config.maxAgeHours, fetchImpl)))
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err))
    }
  }

  const alerts: BuyerLeadAlert[] = []
  const batchSeen = new Set<string>()

  for (const post of rawPosts) {
    const key = post.id || post.url
    if (seen.has(key) || batchSeen.has(key)) continue
    const evaluated = evaluatePost(post, config.maxAgeHours, nowMs)
    if (evaluated) {
      batchSeen.add(key)
      alerts.push(evaluated)
    }
  }

  // Sort high-priority first, then newest first
  alerts.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority === 'high' ? -1 : 1
    return (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0)
  })

  return { alerts, errors, fetchedCount: rawPosts.length }
}
