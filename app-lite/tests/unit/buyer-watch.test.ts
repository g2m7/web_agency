import { describe, expect, it, vi } from 'vitest'
import {
  buildFacebookDigestMessage,
  evaluatePost,
  normalizeFacebookGroupBaseUrl,
  parseFeedXml,
  pollAllSources,
  sendTelegramChunks,
  type BuyerWatchConfig,
  type RawFeedPost,
} from '../../src/services/buyer-watch'

const NOW = Date.parse('2026-12-08T16:00:00.000Z')
const RECENT = '2026-12-08T15:30:00.000Z'
const STALE = '2026-12-01T10:00:00.000Z'

describe('buyer-watch parsing and filtering', () => {
  it('parses Reddit Atom XML entries cleanly', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <feed xmlns="http://www.w3.org/2005/Atom">
        <entry>
          <id>t3_abc123</id>
          <title>[Hiring] Need a fast landing page for our HVAC ads ($1500 budget)</title>
          <link href="https://www.reddit.com/r/forhire/comments/abc123/hiring_landing_page/" />
          <updated>${RECENT}</updated>
          <author><name>/u/hvacowner</name></author>
          <content type="html">&lt;p&gt;Looking for a web developer to build a mobile landing page.&lt;/p&gt;</content>
        </entry>
      </feed>`

    const posts = parseFeedXml(xml, 'reddit:r/forhire', 'hiring')
    expect(posts).toHaveLength(1)
    expect(posts[0].id).toBe('t3_abc123')
    expect(posts[0].url).toContain('/r/forhire/comments/abc123/')
    expect(posts[0].body).toContain('Looking for a web developer')
    expect(posts[0].author).toBe('/u/hvacowner')
  })

  it('parses RSS 2.0 items cleanly', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0"><channel>
        <item>
          <guid>item-1</guid>
          <title>Looking for a web designer for remodeling company</title>
          <link>https://example.com/post/1</link>
          <pubDate>${RECENT}</pubDate>
          <description><![CDATA[Need a website redesign ASAP.]]></description>
        </item>
      </channel></rss>`

    const posts = parseFeedXml(xml, 'rss:alert', 'all')
    expect(posts).toHaveLength(1)
    expect(posts[0].title).toContain('remodeling company')
    expect(posts[0].body).toBe('Need a website redesign ASAP.')
  })

  it('accepts qualified [Hiring] web posts and rejects [For Hire] or lowball posts', () => {
    const goodHiring: RawFeedPost = {
      id: '1',
      source: 'reddit:r/forhire',
      mode: 'hiring',
      title: '[Hiring] Need a landing page for remodeling business - $1,500',
      url: 'https://reddit.com/r/forhire/1',
      body: 'Our Wix site is slow on mobile and ads are not converting.',
      author: 'u/owner',
      publishedAt: RECENT,
    }
    const forHire: RawFeedPost = {
      ...goodHiring,
      id: '2',
      title: '[For Hire] Full stack web developer building landing pages',
    }
    const lowball: RawFeedPost = {
      ...goodHiring,
      id: '3',
      title: '[Hiring] Build me a business website for $50',
    }
    const stale: RawFeedPost = {
      ...goodHiring,
      id: '4',
      publishedAt: STALE,
    }

    const match = evaluatePost(goodHiring, 48, NOW)
    expect(match).not.toBeNull()
    expect(match?.priority).toBe('high')
    expect(match?.matchedSignals).toContain('landing page')

    expect(evaluatePost(forHire, 48, NOW)).toBeNull()
    expect(evaluatePost(lowball, 48, NOW)).toBeNull()
    expect(evaluatePost(stale, 48, NOW)).toBeNull()
  })

  it('requires both web topic and buyer intent in business-owner subreddits', () => {
    const realBuyer: RawFeedPost = {
      id: 'b1',
      source: 'reddit:r/smallbusiness',
      mode: 'buyer',
      title: 'Can anyone recommend a web designer for my HVAC company?',
      url: 'https://reddit.com/r/smallbusiness/b1',
      body: 'Our GoDaddy website is broken on mobile and we need a redesign.',
      author: 'u/hvac',
      publishedAt: RECENT,
    }
    const nonBuyerDiscussion: RawFeedPost = {
      id: 'b2',
      source: 'reddit:r/smallbusiness',
      mode: 'buyer',
      title: 'What accounting software do you use?',
      url: 'https://reddit.com/r/smallbusiness/b2',
      body: 'Trying to compare QuickBooks and Xero.',
      author: 'u/acct',
      publishedAt: RECENT,
    }

    const match = evaluatePost(realBuyer, 48, NOW)
    expect(match).not.toBeNull()
    expect(match?.priority).toBe('high')
    expect(evaluatePost(nonBuyerDiscussion, 48, NOW)).toBeNull()
  })

  it('normalizes Facebook group URLs and generates a 5-minute search digest', () => {
    expect(normalizeFacebookGroupBaseUrl('https://www.facebook.com/groups/remodelersusa/posts/123'))
      .toBe('https://www.facebook.com/groups/remodelersusa')
    expect(normalizeFacebookGroupBaseUrl('1234567890'))
      .toBe('https://www.facebook.com/groups/1234567890')

    const config: BuyerWatchConfig = {
      maxAgeHours: 48,
      redditHiringSubreddits: [],
      redditBuyerSubreddits: [],
      googleAlertsRssUrls: [],
      enableHackerNews: false,
      defaultFacebookQueries: ['need a website', 'landing page'],
      facebookGroups: [
        { name: 'US Contractors', group: 'https://www.facebook.com/groups/uscontractors/' },
      ],
    }

    const digest = buildFacebookDigestMessage(config)
    expect(digest).toContain('US Contractors:')
    expect(digest).toContain('https://www.facebook.com/groups/uscontractors/search/?q=need%20a%20website')
    expect(digest).toContain('https://www.facebook.com/groups/uscontractors/search/?q=landing%20page')
  })

  it('deduplicates seen posts across sources and chunks Telegram payloads', async () => {
    const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
      <feed xmlns="http://www.w3.org/2005/Atom">
        <entry>
          <id>t3_seen</id>
          <title>[Hiring] Need a website for interior design studio</title>
          <link href="https://reddit.com/r/forhire/seen" />
          <updated>${RECENT}</updated>
          <content>Need a new website ASAP.</content>
        </entry>
        <entry>
          <id>t3_fresh</id>
          <title>[Hiring] Need a website redesign for contractor</title>
          <link href="https://reddit.com/r/forhire/fresh" />
          <updated>${RECENT}</updated>
          <content>Looking to hire a web designer, $2000 budget.</content>
        </entry>
      </feed>`

    const mockFetch = vi.fn(async () => new Response(atomXml, { status: 200 })) as unknown as typeof fetch

    const config: BuyerWatchConfig = {
      maxAgeHours: 48,
      redditHiringSubreddits: ['forhire'],
      redditBuyerSubreddits: [],
      googleAlertsRssUrls: [],
      enableHackerNews: false,
      defaultFacebookQueries: [],
      facebookGroups: [],
    }

    const result = await pollAllSources(config, {
      seenIds: new Set(['t3_seen']),
      fetchImpl: mockFetch,
      delayMs: 0,
      nowMs: NOW,
    })

    expect(result.errors).toHaveLength(0)
    expect(result.alerts).toHaveLength(1)
    expect(result.alerts[0].id).toBe('t3_fresh')

    const tgFetch = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })) as unknown as typeof fetch
    const longText = Array.from({ length: 120 }, (_, i) => `Line ${i}: ${'x'.repeat(40)}`).join('\n')
    const sent = await sendTelegramChunks(longText, 'token', 'chat', tgFetch)
    expect(sent).toBeGreaterThan(1)
    expect(tgFetch).toHaveBeenCalledTimes(sent)
  })

  it('uses official Reddit OAuth API when client credentials are provided', async () => {
    const mockFetch = vi.fn(async (url: string | URL) => {
      const s = String(url)
      if (s.includes('/api/v1/access_token')) {
        return new Response(JSON.stringify({ access_token: 'tok_123' }), { status: 200 })
      }
      return new Response(
        JSON.stringify({
          data: {
            children: [
              {
                data: {
                  name: 't3_oauth1',
                  title: '[Hiring] Need a website redesign ($2,000 budget)',
                  permalink: '/r/forhire/comments/oauth1/redesign/',
                  selftext: 'Remodeling company looking for a fast 3-page site.',
                  author: 'builder_bob',
                  created_utc: Math.floor(NOW / 1000) - 600,
                },
              },
            ],
          },
        }),
        { status: 200 },
      )
    }) as unknown as typeof fetch

    const config: BuyerWatchConfig = {
      maxAgeHours: 48,
      redditHiringSubreddits: ['forhire'],
      redditBuyerSubreddits: [],
      googleAlertsRssUrls: [],
      enableHackerNews: false,
      defaultFacebookQueries: [],
      facebookGroups: [],
    }

    const result = await pollAllSources(config, {
      fetchImpl: mockFetch,
      delayMs: 0,
      nowMs: NOW,
      redditClientId: 'cid',
      redditClientSecret: 'csec',
    })

    expect(result.errors).toHaveLength(0)
    expect(result.alerts).toHaveLength(1)
    expect(result.alerts[0].id).toBe('t3_oauth1')
    expect(result.alerts[0].priority).toBe('high')
  })
})
