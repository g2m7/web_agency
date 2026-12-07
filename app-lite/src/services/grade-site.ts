import { lookup } from 'node:dns/promises'
import { request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { BlockList, isIP } from 'node:net'

const privateNetworks = new BlockList()
for (const [network, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3],
] as const) {
  privateNetworks.addSubnet(network, prefix)
}

export function websiteUrl(value: string) {
  const url = new URL(/^[a-z][\w+.-]*:\/\//i.test(value) ? value : `https://${value}`)
  if (
    !['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
    url.port || isIP(url.hostname) || !/\.[a-z][a-z0-9-]+\.?$/i.test(url.hostname)
  ) {
    throw new Error('Enter a public website address.')
  }
  return url
}

async function readPage(url: URL, signal: AbortSignal, headersOnly = false): Promise<{
  status: number
  location?: string
  html: string
  responseMs: number
}> {
  websiteUrl(url.href)
  // shortcut: IPv4 public sites only, add pinned IPv6 support when needed.
  signal.throwIfAborted()
  const { address } = await Promise.race([
    lookup(url.hostname, { family: 4 }),
    new Promise<never>((_, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true })
    }),
  ])
  if (!address || privateNetworks.check(address)) throw new Error('Website must resolve to a public address.')
  signal.throwIfAborted()

  const secure = url.protocol === 'https:'
  return new Promise((resolve, reject) => {
    const started = performance.now()
    // Connect to the validated address while keeping the original Host and TLS identity.
    const request = (secure ? httpsRequest : httpRequest)({
      hostname: address,
      servername: secure ? url.hostname : undefined,
      path: url.pathname + url.search,
      headers: { Host: url.host, 'User-Agent': 'SarbaaSiteGrader/1.0' },
      method: headersOnly ? 'HEAD' : 'GET',
      agent: false,
      signal,
    }, (response) => {
      const status = response.statusCode ?? 0
      const meta = { status, location: response.headers.location, responseMs: performance.now() - started }
      if (headersOnly || status < 200 || status >= 300 || !response.headers['content-type']?.includes('text/html')) {
        response.destroy()
        resolve({ ...meta, html: '' })
        return
      }

      const chunks: Buffer[] = []
      let size = 0
      response.on('data', (chunk: Buffer) => {
        size += chunk.length
        if (size > 1_000_000) {
          response.destroy(new Error('Homepage is too large to grade.'))
          return
        }
        chunks.push(chunk)
      })
      response.on('end', () => resolve({ ...meta, html: Buffer.concat(chunks).toString('utf8') }))
      response.on('error', reject)
    })
    request.on('error', reject)
    request.end()
  })
}

export async function gradeSite(initialUrl: URL) {
  const signal = AbortSignal.timeout(12_000)
  let url = initialUrl
  let page = await readPage(url, signal)
  for (let redirects = 0; redirects < 3 && page.status >= 300 && page.status < 400 && page.location; redirects++) {
    url = new URL(page.location, url)
    page = await readPage(url, signal)
  }
  if (!page.html) throw new Error('The website did not return a readable homepage.')

  const checks = {
    phone: false, contact: false, viewport: false, schema: false, title: false, blocksIndexing: false,
  }
  const links = new Set<string>()
  await new HTMLRewriter()
    .on('meta[name=viewport i]', { element: () => { checks.viewport = true } })
    .on('script[type="application/ld+json" i], [itemtype*="schema.org"]', { element: () => { checks.schema = true } })
    .on('title', { text: (chunk) => { if (chunk.text.trim()) checks.title = true } })
    .on('meta[name=robots i]', {
      element: (meta) => { checks.blocksIndexing ||= /\b(?:noindex|none)\b/i.test(meta.getAttribute('content') ?? '') },
    })
    .on('a[href]', {
      element: (anchor) => {
        const href = anchor.getAttribute('href')!
        if (/^tel:\+?[\d(). -]+$/i.test(href)) checks.phone = true
        if (/(?:^(?:tel|mailto):|\b(?:contact|quote|booking|book-now|schedule)\b)/i.test(href)) checks.contact = true
        if (links.size >= 3 || href.startsWith('#')) return
        try {
          const link = new URL(href, url)
          if (link.origin === url.origin && link.pathname !== url.pathname && !link.search && !link.username && !link.password) {
            links.add(link.pathname)
          }
        } catch {
          // Ignore malformed navigation links.
        }
      },
    })
    .transform(new Response(page.html)).text()

  const sampled = await Promise.all([...links].map(async (path) => {
    const link = new URL(url)
    link.pathname = path
    link.search = ''
    return readPage(link, signal, true).catch(() => null)
  }))
  const broken = sampled.filter((result) => result?.status === 404 || result?.status === 410).length

  const leaks = [
    [url.protocol !== 'https:', 30, 'Serve the homepage and enquiry links over HTTPS.'],
    [!checks.phone, 20, 'Add a tap-to-call link near the top of the mobile homepage.'],
    [!checks.contact, 20, 'Give visitors a clear way to request a quote or book from the homepage.'],
    [!checks.viewport, 15, 'Set a mobile viewport so the page fits phone screens.'],
    [checks.blocksIndexing, 15, 'Check whether the homepage indexing block is intentional.'],
    [broken > 0, 15, `Fix the broken navigation links (${broken} among the links sampled).`],
    [page.responseMs > 1500, 15, 'Investigate the slow homepage server response.'],
    [!checks.schema, 10, 'Add structured business data for your verified services and location.'],
    [!checks.title, 10, 'Add a page title that names your business and primary service.'],
  ] as const
  const findings = leaks.filter(([present]) => present)
  return {
    score: Math.max(0, 100 - findings.reduce((sum, [, weight]) => sum + weight, 0)),
    leaks: findings.map(([, , fix]) => fix),
  }
}
