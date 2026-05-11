/**
 * Validate top-ranked niche/city pairs with scrape → enrich → validate pipeline.
 *
 * Usage: bun run scripts/validate-top-pairs.ts
 *
 * Picks top 3 ranked pairs for 5 strong niches, scrapes Google Maps,
 * enriches emails from websites, validates email deliverability,
 * and prints a summary.
 */

import { getDb } from "../src/db";
import type { DbClient } from "../src/db";
import type { ScheduledJob } from "../src/jobs/queue";
import {
  handleNicheValidate,
  handleEmailEnrich,
  handleEmailValidate,
} from "../src/jobs/handlers/index";

const TARGET_NICHES = [
  "hvac",
  "asphalt paving",
  "foundation repair",
  "pool services",
  "auto detailing",
];

const PAIRS_PER_NICHE = 3;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function getTopPairs(db: DbClient): Promise<
  Array<{ id: string; niche: string; city: string; state: string; totalScore: number }>
> {
  const pairIds: string[] = [];
  // Query top 3 for each niche
  for (const niche of TARGET_NICHES) {
    const result = await db.find({
      collection: "niche-city-pairs",
      where: { niche: { equals: niche } },
      limit: PAIRS_PER_NICHE,
      sort: "-totalScore",
    });
    for (const p of result.docs) {
      pairIds.push(String(p.id));
    }
  }
  // Fetch full details
  const pairs: Array<{ id: string; niche: string; city: string; state: string; totalScore: number }> = [];
  for (const id of pairIds) {
    try {
      const p = await db.findByID({ collection: "niche-city-pairs", id });
      pairs.push({
        id: String(p.id),
        niche: p.niche ?? "",
        city: p.city ?? "",
        state: p.state ?? "",
        totalScore: (p.totalScore ?? p.total_score ?? 0) as number,
      });
    } catch {
      console.warn(`Pair ${id} not found`);
    }
  }
  return pairs;
}

function makeJob(
  name: string,
  data: Record<string, unknown>,
): ScheduledJob {
  return {
    id: `script_${name}_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    name,
    data,
    attemptsMade: 0,
    maxAttempts: 3,
  };
}

async function main() {
  const db = getDb();
  console.log("=== Validate Top Pairs Pipeline ===\n");

  // Step 1: Get top pairs
  const pairs = await getTopPairs(db);
  console.log(`Found ${pairs.length} pairs to validate:\n`);
  for (const p of pairs) {
    console.log(`  ${p.niche} / ${p.city}, ${p.state} (score: ${p.totalScore})`);
  }
  console.log("");

  // Step 2: Run niche_validate for each pair (sequential with delay)
  const results: Array<{
    pairId: string;
    niche: string;
    city: string;
    state: string;
    leadsCreated: number;
    totalLeads: number;
    contactablePct: number;
    weakPct: number;
    error?: string;
  }> = [];

  let i = 0;
  for (const pair of pairs) {
    i++;
    console.log(`\n[${i}/${pairs.length}] Scraping ${pair.niche} / ${pair.city}, ${pair.state}...`);
    try {
      const job = makeJob("niche_validate", { nicheCityPairId: pair.id });
      const output = await handleNicheValidate(db, job);
      results.push({
        pairId: pair.id,
        niche: pair.niche,
        city: pair.city,
        state: pair.state,
        leadsCreated: (output.leads_created as number) ?? 0,
        totalLeads: (output.validation as any)?.totalLeads ?? 0,
        contactablePct: (output.validation as any)?.contactablePct ?? 0,
        weakPct: (output.validation as any)?.weakPct ?? 0,
      });
      console.log(
        `  -> ${output.leads_created} new leads (${(output.validation as any)?.totalLeads} total, ${(output.validation as any)?.contactablePct}% contactable)`
      );
    } catch (err: any) {
      console.error(`  FAILED: ${err.message}`);
      results.push({
        pairId: pair.id,
        niche: pair.niche,
        city: pair.city,
        state: pair.state,
        leadsCreated: 0,
        totalLeads: 0,
        contactablePct: 0,
        weakPct: 0,
        error: err.message,
      });
    }
    // Delay between pairs to avoid Google rate limiting
    if (i < pairs.length) {
      console.log("  (waiting 10s before next pair...)");
      await sleep(10_000);
    }
  }

  // Step 3: Run email enrichment
  console.log("\n=== Email Enrichment ===");
  const enrichJob = makeJob("email_enrich", { batchSize: 200, triggeredBy: "validate_top_pairs" });
  const enrichResult = await handleEmailEnrich(db, enrichJob);
  console.log(
    `Processed: ${enrichResult.processed}, Emails found: ${enrichResult.emails_found}, Candidates: ${enrichResult.candidates_found}`
  );

  // Step 4: Run email validation
  console.log("\n=== Email Validation ===");
  const validateJob = makeJob("email_validate", { batchSize: 100, triggeredBy: "validate_top_pairs" });
  const validateResult = await handleEmailValidate(db, validateJob);
  console.log(
    `Validated: ${validateResult.validated}, Valid: ${validateResult.valid}, Risky: ${validateResult.risky}, Invalid: ${validateResult.invalid}`
  );

  // Step 5: Build per-pair detailed stats from DB
  console.log("\n=== Per-Pair Detail Summary ===\n");

  const summary: Array<Record<string, any>> = [];

  for (const r of results) {
    // Fetch leads for this pair
    const pairLeads = await db.find({
      collection: "leads",
      where: { niche_city_pair_id: { equals: r.pairId } },
      limit: 200,
    });

    const totalL = pairLeads.docs.length;
    const withWebsite = pairLeads.docs.filter(
      (l: any) => l.websiteUrl || l.website_url
    ).length;
    const withPhone = pairLeads.docs.filter((l: any) => l.phone).length;
    const withEmail = pairLeads.docs.filter((l: any) => l.email).length;
    const validEmails = pairLeads.docs.filter(
      (l: any) => l.email_status === "valid" || l.emailStatus === "valid"
    ).length;
    const riskyEmails = pairLeads.docs.filter(
      (l: any) => l.email_status === "risky" || l.emailStatus === "risky"
    ).length;
    const invalidEmails = pairLeads.docs.filter(
      (l: any) => l.email_status === "invalid" || l.emailStatus === "invalid"
    ).length;

    // Get validation_contactable_pct and validation_weak_pct from the pair record
    let pairRecord: any = null;
    try {
      pairRecord = await db.findByID({ collection: "niche-city-pairs", id: r.pairId });
    } catch {}

    const vContactable = pairRecord
      ? (pairRecord.validationContactablePct ?? pairRecord.validation_contactable_pct ?? r.contactablePct)
      : r.contactablePct;
    const vWeak = pairRecord
      ? (pairRecord.validationWeakPct ?? pairRecord.validation_weak_pct ?? r.weakPct)
      : r.weakPct;

    summary.push({
      niche: r.niche,
      cityState: `${r.city}, ${r.state}`,
      pairId: r.pairId,
      leads: totalL,
      withWebsite,
      withPhone,
      emailsFound: withEmail,
      validEmails,
      riskyEmails,
      invalidEmails,
      contactablePct: vContactable,
      weakPct: vWeak,
      notes: "",
    });

    console.log(
      `${r.niche.padEnd(20)} ${(r.city + ", " + r.state).padEnd(22)} ` +
      `leads:${String(totalL).padStart(2)} ` +
      `web:${String(withWebsite).padStart(2)} ` +
      `phone:${String(withPhone).padStart(2)} ` +
      `email:${String(withEmail).padStart(2)} ` +
      `valid:${String(validEmails).padStart(2)} ` +
      `contacts:${String(vContactable).padStart(2)}% ` +
      `weak:${String(vWeak).padStart(2)}%`
    );
  }

  // Step 6: Print overall metrics
  console.log("\n=== Overall ===");
  const totalLeads = await db.find({ collection: "leads", limit: 0 });
  const totalEnriched = await db.find({
    collection: "leads",
    where: { email_status: { not_equals: "pending" } },
    limit: 0,
  });
  console.log(`Total leads in DB: ${totalLeads.totalDocs}`);
  console.log(`Leads with email status resolved: ${totalEnriched.totalDocs}`);

  // Step 7: Identify best pairs
  console.log("\n=== Best Pairs (by contactable & weak rate) ===");
  const sorted = [...summary].sort((a, b) => {
    const aScore = a.validEmails * 2 + a.withPhone + a.withWebsite;
    const bScore = b.validEmails * 2 + b.withPhone + b.withWebsite;
    return bScore - aScore;
  });
  for (const s of sorted.slice(0, 5)) {
    console.log(
      `  ${s.niche.padEnd(20)} ${s.cityState.padEnd(22)} ` +
      `valid:${String(s.validEmails).padStart(2)} phone:${String(s.withPhone).padStart(2)} web:${String(s.withWebsite).padStart(2)}`
    );
  }

  // Saturation notes
  console.log("\n=== Saturation Notes ===");
  for (const s of summary) {
    const notes: string[] = [];
    if (s.leads === 0) notes.push("zero leads scraped — likely Google block or empty market");
    if (s.validEmails === 0 && s.leads > 5) notes.push("email-sparse (contact-form-heavy niche/city)");
    if (s.contactablePct < 30) notes.push("low contactability (<30%)");
    if (s.weakPct < 20) notes.push("low weak-site rate — may be competitive market");
    if (s.weakPct > 50) notes.push("high weak-site rate — good prospecting ground");
    if (s.validEmails >= 3) notes.push("actionable email count");
    if (notes.length === 0) notes.push("insufficient data");
    s.notes = notes.join("; ");
    console.log(`  ${s.niche.padEnd(20)} ${s.cityState.padEnd(22)} ${s.notes}`);
  }

  console.log("\n=== Pipeline Complete ===");
}

main().catch((err) => {
  console.error("Pipeline failed:", err);
  process.exit(1);
});
