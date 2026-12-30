import { spawnSync } from "node:child_process";
import { resolveMx } from "node:dns/promises";
import fs from "node:fs";
import path from "node:path";
import {
  checkSessionStatus,
  connectChrome,
  DEFAULT_CDP_URL,
  detectBlockOrAuth,
  extractEmailsFromText,
  inspectPage,
} from "./cdp.ts";

export interface DiscoveredLead {
  company: string;
  location: string;
  website: string;
  phone?: string;
  source_url?: string;
  query?: string;
}

export interface ScreenedLead {
  company: string;
  location: string;
  website: string;
  domain: string;
  phone?: string;
  owner_or_contact?: string;
  business_email?: string;
  all_emails: string[];
  email_status: "Missing" | "Unverified" | "Invalid";
  email_checked?: string;
  has_whatsapp: boolean;
  matched_keywords: string[];
  owner_source_url?: string;
  contact_source_url?: string;
  discovery_source?: string;
  researched_at: string;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function normalizeCompany(name: string): string {
  let cleaned = name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const suffix of [" inc", " llc", " ltd", " pvt ltd", " private limited", " co", " corp"]) {
    if (cleaned.endsWith(suffix)) {
      cleaned = cleaned.slice(0, -suffix.length).trim();
    }
  }
  return cleaned;
}

function extractDomain(urlOrEmail?: string | null): string {
  if (!urlOrEmail) return "";
  let text = urlOrEmail.trim().toLowerCase();
  try {
    if (text.includes("@") && !text.includes("://")) {
      text = text.split("@")[1] || "";
    } else {
      if (!text.includes("://")) text = `https://${text}`;
      text = new URL(text).hostname;
    }
  } catch {
    return "";
  }
  if (text.startsWith("www.")) text = text.slice(4);
  if (["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "rediffmail.com"].includes(text)) {
    return "";
  }
  return text;
}

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractLinksFromHtml(baseUrl: string, html: string): Array<{ text: string; href: string }> {
  const links: Array<{ text: string; href: string }> = [];
  const re = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const rawHref = m[1].trim();
    const label = stripHtml(m[2]).slice(0, 100);
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("javascript:")) continue;
    try {
      const abs = new URL(rawHref, baseUrl).toString();
      links.push({ text: label, href: abs });
    } catch {
      // ignore invalid href
    }
  }
  return links;
}

async function fetchPublicHtml(url: string): Promise<{
  ok: boolean;
  url: string;
  text: string;
  emails: string[];
  links: Array<{ text: string; href: string }>;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      },
      redirect: "follow",
    });
    if (!res.ok) {
      return { ok: false, url: res.url || url, text: "", emails: [], links: [] };
    }
    const html = await res.text();
    const finalUrl = res.url || url;
    const links = extractLinksFromHtml(finalUrl, html);
    const mailtos = links
      .filter((l) => l.href.toLowerCase().startsWith("mailto:"))
      .map((l) => l.href.replace(/^mailto:/i, "").split("?")[0].trim().toLowerCase());
    const text = stripHtml(html);
    const emails = Array.from(new Set([...mailtos, ...extractEmailsFromText(`${html} ${text}`)]));
    return { ok: text.length > 150, url: finalUrl, text: text.slice(0, 25000), emails, links };
  } catch {
    return { ok: false, url, text: "", emails: [], links: [] };
  } finally {
    clearTimeout(timer);
  }
}

const NON_PERSON_WORDS = new Set([
  "tips", "guide", "services", "about", "contact", "home", "privacy", "terms", "blog",
  "faq", "faqs", "gallery", "projects", "custom", "reviews", "story", "team",
  "solutions", "commercial", "industrial", "operator", "company", "business",
]);

function findOwnerSignals(text: string): string[] {
  const hits: string[] = [];
  const patterns = [
    /\b([A-Z][a-z]{1,20}(?:\s+[A-Z][a-z]{1,20}){1,2})\s*(?:,|\s-|\sis\s+the|\s+serves\s+as)\s*(?:Owner|Co-Owner|Founder|Co-Founder|President|Managing Director|Proprietor|Director|CEO)\b/g,
    /\b(?:Owner|Co-Owner|Founder|Co-Founder|President|Managing Director|Proprietor|CEO)\s*(?::|-|–)\s*([A-Z][a-z]{1,20}(?:\s+[A-Z][a-z]{1,20}){1,2})\b/g,
  ];
  for (const re of patterns) {
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      const candidateName = (m[1] || "").trim();
      const words = candidateName.toLowerCase().split(/\s+/);
      if (words.length < 2 || words.some((w) => NON_PERSON_WORDS.has(w))) continue;
      if (!hits.includes(candidateName)) hits.push(candidateName);
      if (hits.length >= 4) return hits;
    }
  }
  return hits;
}

function selectRelevantSubpages(
  baseUrl: string,
  links: Array<{ text: string; href: string }>,
): { aboutUrls: string[]; contactUrls: string[] } {
  const baseHost = extractDomain(baseUrl);
  const aboutUrls: string[] = [];
  const contactUrls: string[] = [];
  for (const link of links) {
    if (extractDomain(link.href) !== baseHost) continue;
    const target = `${link.text} ${link.href}`.toLowerCase();
    if (/(about|team|founder|owner|story|who-we-are|leadership)/.test(target)) {
      if (!aboutUrls.includes(link.href)) aboutUrls.push(link.href);
    }
    if (/(contact|quote|enquiry|inquiry|services|pricing|book)/.test(target)) {
      if (!contactUrls.includes(link.href)) contactUrls.push(link.href);
    }
  }
  return { aboutUrls: aboutUrls.slice(0, 3), contactUrls: contactUrls.slice(0, 3) };
}

async function checkMailDomain(lead: ScreenedLead): Promise<void> {
  if (!lead.business_email || lead.email_status !== "Unverified") return;
  const domain = lead.business_email.split("@")[1];
  if (!domain) return;
  let exchanges: string[] = [];
  try {
    exchanges = (await resolveMx(domain)).map((r) => r.exchange);
  } catch {
    // Resolver failures leave the address unverified.
  }
  if (!exchanges.length && process.platform === "win32") {
    const result = spawnSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "Resolve-DnsName -Name $env:MAIL_DOMAIN -Type MX -DnsOnly -ErrorAction Stop | Select-Object -ExpandProperty NameExchange",
      ],
      {
        env: { ...process.env, MAIL_DOMAIN: domain },
        encoding: "utf8",
        timeout: 10000,
        windowsHide: true,
      },
    );
    if (result.status !== 0 || !result.stdout.trim()) return;
    exchanges = result.stdout.trim().split(/\s+/);
  }
  if (!exchanges.length) return;
  lead.email_checked = todayIso();
  if (exchanges.length === 1 && exchanges[0] === ".") lead.email_status = "Invalid";
}

async function screenWebsite(
  candidate: DiscoveredLead,
  keywords: string[],
  useCdp: boolean,
): Promise<ScreenedLead> {
  let home = await fetchPublicHtml(candidate.website);

  let browserCtx: Awaited<ReturnType<typeof connectChrome>> | null = null;
  if (!home.ok && useCdp) {
    browserCtx = await connectChrome();
    const page = await browserCtx.context.newPage();
    try {
      const extracted = await inspectPage(page, candidate.website);
      home = {
        ok: extracted.ok,
        url: extracted.url,
        text: extracted.text,
        emails: extracted.emails,
        links: extracted.links,
      };
    } finally {
      await page.close();
    }
  }

  const { aboutUrls, contactUrls } = selectRelevantSubpages(home.url || candidate.website, home.links);
  const emails = new Set<string>(home.emails);
  const ownerHits = [...findOwnerSignals(home.text)];
  const texts: string[] = [home.text];
  let bestOwnerUrl = aboutUrls[0] || home.url || candidate.website;
  const bestContactUrl = contactUrls[0] || home.url || candidate.website;

  for (const url of [...aboutUrls, ...contactUrls]) {
    const sub = await fetchPublicHtml(url);
    if (!sub.ok) continue;
    sub.emails.forEach((e) => emails.add(e));
    const subOwners = findOwnerSignals(sub.text);
    if (subOwners.length > 0 && ownerHits.length === 0) {
      bestOwnerUrl = sub.url;
    }
    subOwners.forEach((h) => {
      if (!ownerHits.includes(h)) ownerHits.push(h);
    });
    texts.push(sub.text);
  }

  if (browserCtx) {
    await browserCtx.browser.close();
  }

  const combinedText = texts.join(" ");
  const lower = combinedText.toLowerCase();
  const matchedKeywords = keywords.filter((kw) => lower.includes(kw.toLowerCase()));
  const emailList = Array.from(emails);
  const domain = extractDomain(candidate.website);
  const preferredEmail =
    emailList.find((e) => domain && e.endsWith(`@${domain}`) && !e.startsWith("noreply")) ||
    emailList.find((e) => !e.startsWith("noreply")) ||
    "";

  const hasWhatsapp =
    lower.includes("whatsapp") ||
    home.links.some((l) => l.href.includes("wa.me") || l.href.includes("whatsapp.com"));

  const lead: ScreenedLead = {
    company: candidate.company,
    location: (candidate.location || "").replace(/[\uE000-\uF8FF]/g, "").trim(),
    website: candidate.website,
    domain,
    phone: candidate.phone,
    owner_or_contact: ownerHits[0] || undefined,
    business_email: preferredEmail || undefined,
    all_emails: emailList,
    email_status: preferredEmail ? "Unverified" : "Missing",
    has_whatsapp: hasWhatsapp,
    matched_keywords: matchedKeywords,
    owner_source_url: bestOwnerUrl,
    contact_source_url: bestContactUrl,
    discovery_source: candidate.query || candidate.source_url || "web",
    researched_at: todayIso(),
  };

  await checkMailDomain(lead);
  return lead;
}

function writeJsonOutput(outPath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2), "utf-8");
}

async function cmdDiscoverMaps(query: string, limit: number, outPath: string): Promise<void> {
  const { browser, context } = await connectChrome(DEFAULT_CDP_URL);
  const page = await context.newPage();
  const discovered: DiscoveredLead[] = [];
  const seenDomains = new Set<string>();
  const seenNames = new Set<string>();

  try {
    const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
    console.error(`[discover-maps] Searching: ${query}`);
    await page.goto(searchUrl, { timeout: 30000 });
    await page.waitForTimeout(3000);

    const currentUrl = await page.url().catch(() => searchUrl);
    const title = await page.title().catch(() => "");
    const bodyText = await page.evaluateFn(() => document.body?.innerText || "").catch(() => "");
    const blocked = detectBlockOrAuth(currentUrl, title, bodyText);
    if (blocked) throw new Error(blocked);

    const placeHrefs = await page.evaluateFn(() => {
      const anchors = Array.from(document.querySelectorAll('a[href*="/maps/place/"]'));
      return Array.from(
        new Set(anchors.map((a) => (a as HTMLAnchorElement).href).filter(Boolean)),
      );
    });

    for (const placeUrl of placeHrefs.slice(0, Math.max(limit * 2, 15))) {
      if (discovered.length >= limit) break;
      await page.goto(placeUrl, { timeout: 25000 });
      await page.waitForTimeout(2000);

      const details = await page.evaluateFn(() => {
        const h1 = document.querySelector("h1");
        const name = h1 ? h1.textContent?.trim() || "" : "";
        const webEl = document.querySelector('a[data-item-id="authority"]') as HTMLAnchorElement | null;
        const addrEl = document.querySelector('button[data-item-id="address"]');
        const phoneEl = document.querySelector('button[data-item-id^="phone:"]');
        return {
          name,
          website: webEl ? webEl.href : "",
          address: addrEl ? addrEl.textContent?.trim() || "" : "",
          phone: phoneEl ? phoneEl.textContent?.trim() || "" : "",
        };
      });

      if (!details.name || !details.website) continue;
      const norm = normalizeCompany(details.name);
      const dom = extractDomain(details.website);
      if (seenNames.has(norm) || (dom && seenDomains.has(dom))) continue;

      seenNames.add(norm);
      if (dom) seenDomains.add(dom);

      const cleanText = (s: string) => s.replace(/[\uE000-\uF8FF]/g, "").trim();
      discovered.push({
        company: details.name,
        location: cleanText(details.address),
        website: details.website,
        phone: details.phone ? cleanText(details.phone) : undefined,
        source_url: placeUrl,
        query,
      });
    }
  } finally {
    await page.close();
    await browser.close();
  }

  writeJsonOutput(outPath, discovered);
  console.log(JSON.stringify({ discovered_count: discovered.length, output_file: outPath }, null, 2));
}

async function cmdDiscoverDirectory(
  source: "indiamart" | "justdial",
  query: string,
  city: string,
  limit: number,
  outPath: string,
): Promise<void> {
  const searchUrl =
    source === "indiamart"
      ? `https://dir.indiamart.com/search.mp?ss=${encodeURIComponent(`${query} ${city}`.trim())}`
      : `https://www.justdial.com/${encodeURIComponent(city)}/${encodeURIComponent(query.replace(/\s+/g, "-"))}`;

  const { browser, context } = await connectChrome(DEFAULT_CDP_URL);
  const page = await context.newPage();
  const discovered: DiscoveredLead[] = [];
  const seenNames = new Set<string>();
  const seenDomains = new Set<string>();

  try {
    console.error(`[discover-${source}] Read-only listing scan: ${searchUrl}`);
    const res = await inspectPage(page, searchUrl, 3000);
    if (!res.ok) throw new Error(res.blockedReason || `Paused at ${searchUrl}`);

    const candidates = await page.evaluateFn(() => {
      const items: Array<{ name: string; href: string }> = [];
      const seen = new Set<string>();
      for (const a of Array.from(document.querySelectorAll("a[href]"))) {
        const href = (a as HTMLAnchorElement).href || "";
        const text = (a.textContent || "").replace(/\s+/g, " ").trim();
        if (text.length < 4 || text.length > 90) continue;
        if (
          /get best price|send enquiry|contact supplier|call now|view mobile|request callback|login|sign in/i.test(
            text,
          )
        ) {
          continue;
        }
        const isCompanyCard =
          href.includes("indiamart.com/proddetail") ||
          href.includes("indiamart.com/company") ||
          (href.includes("indiamart.com/") && a.closest("[class*='company'], [class*='card'], h2, h3")) ||
          (href.includes("justdial.com/") && href.includes("_BZDET"));
        if (!isCompanyCard) continue;
        if (seen.has(text.toLowerCase())) continue;
        seen.add(text.toLowerCase());
        items.push({ name: text, href });
      }
      return items.slice(0, 30);
    });

    for (const item of candidates) {
      if (discovered.length >= limit) break;
      const norm = normalizeCompany(item.name);
      if (!norm || seenNames.has(norm)) continue;

      const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(`${item.name} ${city} official website`)}`;
      const gRes = await inspectPage(page, googleUrl, 2000);
      if (!gRes.ok) throw new Error(gRes.blockedReason || `Google search paused at ${googleUrl}`);

      const external = gRes.links.find((l) => {
        const d = extractDomain(l.href);
        return (
          d &&
          !d.includes("google.") &&
          !d.includes("indiamart.com") &&
          !d.includes("justdial.com") &&
          !d.includes("tradeindia.com") &&
          !d.includes("facebook.com") &&
          !d.includes("instagram.com") &&
          !d.includes("youtube.com") &&
          !d.includes("linkedin.com")
        );
      });

      if (!external) continue;
      const dom = extractDomain(external.href);
      if (dom && seenDomains.has(dom)) continue;
      if (dom) seenDomains.add(dom);
      seenNames.add(norm);

      discovered.push({
        company: item.name,
        location: city,
        website: external.href,
        source_url: item.href,
        query: `${source}:${query}`,
      });
    }
  } finally {
    await page.close();
    await browser.close();
  }

  writeJsonOutput(outPath, discovered);
  console.log(JSON.stringify({ source, city, discovered_count: discovered.length, output_file: outPath }, null, 2));
}

async function cmdScreen(
  inputPath: string,
  keywords: string[],
  useCdp: boolean,
  outPath: string,
): Promise<void> {
  const items = JSON.parse(fs.readFileSync(inputPath, "utf-8")) as DiscoveredLead[];
  const screened: ScreenedLead[] = [];
  for (const item of items) {
    if (!item.website) continue;
    console.error(`[screen] Checking ${item.company} (${item.website})...`);
    screened.push(await screenWebsite(item, keywords, useCdp));
  }
  writeJsonOutput(outPath, screened);
  console.log(JSON.stringify({ screened_count: screened.length, output_file: outPath }, null, 2));
}

async function lookupApolloDomain(
  page: Awaited<ReturnType<Awaited<ReturnType<typeof connectChrome>>["context"]["newPage"]>>,
  domain: string,
): Promise<{ ok: boolean; blockedReason?: string; text: string; emails: string[] }> {
  await page.goto("https://app.apollo.io/#/people", { timeout: 25000 });
  await page.waitForTimeout(3000);
  let url = await page.url().catch(() => "");
  const title = await page.title().catch(() => "");
  let body = await page.evaluateFn(() => document.body?.innerText || "").catch(() => "");

  if (url.includes("#/onboard")) {
    await page.evaluateFn(() => {
      const btn = Array.from(document.querySelectorAll("button, a")).find((el) =>
        /start searching/i.test(el.textContent || ""),
      );
      if (btn) (btn as HTMLElement).click();
    });
    await page.waitForTimeout(3000);
    url = await page.url().catch(() => "");
    body = await page.evaluateFn(() => document.body?.innerText || "").catch(() => "");
  }

  const blocked = detectBlockOrAuth(url, title, body);
  if (blocked) return { ok: false, blockedReason: blocked, text: body, emails: [] };

  await page.clickSelector('button[aria-label="Search or ask a question in Apollo"]');
  await page.waitForTimeout(600);
  const typed = await page.typeInto('input[aria-label="Quick search"]', domain);
  if (typed) {
    await page.waitForTimeout(2500);
    await page.pressKey("Enter", "Enter", 13);
    await page.waitForTimeout(3000);
  }

  const resultText = await page.evaluateFn(() => document.body?.innerText || "").catch(() => "");
  return {
    ok: true,
    text: resultText.slice(0, 20000),
    emails: extractEmailsFromText(resultText),
  };
}

async function cmdEnrichBrowser(inputPath: string, outPath: string): Promise<void> {
  const items = JSON.parse(fs.readFileSync(inputPath, "utf-8")) as ScreenedLead[];
  const { browser, context } = await connectChrome(DEFAULT_CDP_URL);
  const page = await context.newPage();

  try {
    for (const lead of items) {
      const domain = lead.domain || extractDomain(lead.website || lead.owner_source_url || "");
      await checkMailDomain(lead);

      const needsApollo = (!lead.owner_or_contact || !lead.business_email) && Boolean(domain);
      if (!needsApollo || !domain) continue;

      console.error(`[enrich] Apollo lookup: ${domain}`);
      const res = await lookupApolloDomain(page, domain);
      if (!res.ok) throw new Error(res.blockedReason || `Apollo paused at ${domain}`);

      if (!lead.owner_or_contact) {
        const ownerHints = findOwnerSignals(res.text);
        if (ownerHints.length > 0) lead.owner_or_contact = ownerHints[0];
      }

      if (!lead.business_email) {
        const domainEmail = res.emails.find((e) => e.endsWith(`@${domain}`));
        if (domainEmail) {
          lead.business_email = domainEmail;
          lead.email_status = "Unverified";
          lead.email_checked = todayIso();
        }
      }
    }
  } finally {
    await page.close();
    await browser.close();
  }

  writeJsonOutput(outPath, items);
  console.log(JSON.stringify({ enriched_count: items.length, output_file: outPath }, null, 2));
}

function getFlag(args: string[], name: string): string | undefined {
  const idx = args.indexOf(name);
  if (idx >= 0 && idx + 1 < args.length) return args[idx + 1];
  return undefined;
}

async function main(): Promise<void> {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log(`Usage: bun tools/research-leads.ts <command> [options]

Commands:
  check-cdp                       Verify Chrome CDP connection & list open tabs
  discover-maps --query "..." [--limit 10] [--out results.json]
                                  Discover businesses on Google Maps via Chrome CDP
  discover-dir --source <indiamart|justdial> --query "..." [--city Mumbai] [--limit 10] [--out results.json]
                                  Read-only directory scan + official website resolution
  screen --input <file.json> [--keywords "kw1,kw2"] [--cdp] [--out screened.json]
                                  Crawl candidate websites for contacts, emails, WhatsApp, and MX records
  enrich-browser --input <file.json> [--out enriched.json]
                                  Run MX check + Apollo lookup via logged-in Chrome CDP`);
    return;
  }

  if (cmd === "check-cdp") {
    await checkSessionStatus(DEFAULT_CDP_URL);
  } else if (cmd === "discover-maps") {
    const query = getFlag(rest, "--query");
    if (!query) throw new Error("--query is required");
    const limit = Number(getFlag(rest, "--limit") || "10");
    const out = getFlag(rest, "--out") || `maps-discovered-${todayIso()}.json`;
    await cmdDiscoverMaps(query, limit, out);
  } else if (cmd === "discover-dir") {
    const source = (getFlag(rest, "--source") || "indiamart") as "indiamart" | "justdial";
    const query = getFlag(rest, "--query");
    if (!query) throw new Error("--query is required");
    const city = getFlag(rest, "--city") || "Mumbai";
    const limit = Number(getFlag(rest, "--limit") || "10");
    const out = getFlag(rest, "--out") || `${source}-discovered-${todayIso()}.json`;
    await cmdDiscoverDirectory(source, query, city, limit, out);
  } else if (cmd === "screen") {
    const input = getFlag(rest, "--input");
    if (!input) throw new Error("--input is required");
    const keywords = (getFlag(rest, "--keywords") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const out = getFlag(rest, "--out") || input.replace(/\.json$/i, ".screened.json");
    await cmdScreen(input, keywords, rest.includes("--cdp"), out);
  } else if (cmd === "enrich-browser") {
    const input = getFlag(rest, "--input");
    if (!input) throw new Error("--input is required");
    const out = getFlag(rest, "--out") || input.replace(/\.json$/i, ".enriched.json");
    await cmdEnrichBrowser(input, out);
  } else {
    throw new Error(`Unknown command: ${cmd}`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
