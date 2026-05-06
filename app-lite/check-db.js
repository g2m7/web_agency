import { Database } from 'bun:sqlite';
const db = new Database('./data/agency.db');

// List all tables
process.stdout.write('\n=== Tables ===\n');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all();
for (const t of tables) process.stdout.write(`  ${t.name}\n`);

// Jobs table columns
process.stdout.write('\n=== jobs columns ===\n');
const jobCols = db.prepare("PRAGMA table_info(jobs)").all();
for (const c of jobCols) process.stdout.write(`  ${c.name} (${c.type})\n`);

// niche_city_pairs columns
process.stdout.write('\n=== niche_city_pairs columns ===\n');
const pairCols = db.prepare("PRAGMA table_info(niche_city_pairs)").all();
for (const c of pairCols) process.stdout.write(`  ${c.name} (${c.type})\n`);

// Recent jobs
process.stdout.write('\n=== Recent niche jobs ===\n');
const jobs = db.prepare("SELECT id, job_type, status, created_at, completed_at FROM jobs WHERE job_type LIKE '%niche%' ORDER BY created_at DESC LIMIT 5").all();
for (const j of jobs) {
  process.stdout.write(`  ${j.job_type} | ${j.status} | ${j.created_at} -> ${j.completed_at}\n`);
}

// Pair count
process.stdout.write('\n=== Pair count ===\n');
const cnt = db.prepare('SELECT COUNT(*) as c FROM niche_city_pairs').get();
process.stdout.write(`  Total: ${cnt.c}\n`);

// By status
process.stdout.write('\n=== Pairs by status ===\n');
const stats = db.prepare('SELECT status, COUNT(*) as c FROM niche_city_pairs GROUP BY status').all();
for (const s of stats) process.stdout.write(`  ${s.status}: ${s.c}\n`);

// Recent pairs
process.stdout.write('\n=== Recent pairs ===\n');
const pairs = db.prepare('SELECT id, niche, city, status, total_score, created_at FROM niche_city_pairs ORDER BY created_at DESC LIMIT 10').all();
for (const p of pairs) {
  process.stdout.write(`  ${String(p.id).slice(0,8)} | ${p.niche} | ${p.city} | ${p.status} | score=${p.total_score} | ${p.created_at}\n`);
}

// Last job output
process.stdout.write('\n=== Last niche_discover output ===\n');
const lastJob = db.prepare("SELECT output_data, error_message FROM jobs WHERE job_type = 'niche_discover' ORDER BY created_at DESC LIMIT 1").get();
if (lastJob) {
  if (lastJob.error_message) process.stdout.write(`  ERROR: ${lastJob.error_message}\n`);
  if (lastJob.output_data) {
    try {
      const out = JSON.parse(lastJob.output_data);
      process.stdout.write(JSON.stringify(out, null, 2) + '\n');
    } catch {
      process.stdout.write(`  Raw: ${lastJob.output_data}\n`);
    }
  } else {
    process.stdout.write('  (no output yet - job still running)\n');
  }
}

// Current job status
process.stdout.write('\n=== Current niche_discover job ===\n');
const curJob = db.prepare("SELECT id, status, started_at, completed_at FROM jobs WHERE job_type = 'niche_discover' ORDER BY created_at DESC LIMIT 1").get();
if (curJob) process.stdout.write(`  ${curJob.id.slice(0,8)} | ${curJob.status} | ${curJob.started_at} -> ${curJob.completed_at || 'running...'}\n`);

// Discovery config
process.stdout.write('\n=== Discovery config ===\n');
const cfg = db.prepare("SELECT * FROM system_config LIMIT 1").get();
if (cfg) {
  const cols = Object.keys(cfg);
  for (const c of cols) {
    if (c.includes('discovery')) {
      process.stdout.write(`  ${c}: ${cfg[c]}\n`);
    }
  }
}
