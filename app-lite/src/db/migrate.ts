import { Database } from 'bun:sqlite'
import * as schema from './schema'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import { sql } from 'drizzle-orm'

/**
 * Initialize database: create all tables if they don't exist.
 * This replaces the need for running drizzle-kit migrations during dev.
 */
export async function initializeDatabase() {
  const dbPath = process.env.DATABASE_PATH ?? './data/agency.db'
  const sqlite = new Database(dbPath, { create: true })

  sqlite.exec('PRAGMA journal_mode = WAL;')
  sqlite.exec('PRAGMA foreign_keys = ON;')

  // Create tables using raw SQL
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS operators (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'operator',
      hash TEXT,
      salt TEXT,
      login_attempts INTEGER DEFAULT 0,
      lock_until TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      business_name TEXT NOT NULL,
      niche TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      website_url TEXT,
      google_maps_url TEXT,
      email TEXT,
      phone TEXT,
      decision_maker TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      audit_score INTEGER,
      audit_data TEXT,
      priority_tier TEXT,
      exclusion_reason TEXT,
      source TEXT DEFAULT 'google_maps',
      niche_city_key TEXT NOT NULL UNIQUE,
      email_source TEXT,
      email_confidence TEXT,
      email_status TEXT DEFAULT 'pending',
      enriched_at TEXT,
      enrichment_error TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      lead_id TEXT UNIQUE,
      business_name TEXT NOT NULL,
      contact_person TEXT,
      email TEXT NOT NULL,
      phone TEXT,
      plan TEXT NOT NULL,
      plan_price_cents INTEGER,
      status TEXT NOT NULL DEFAULT 'pending_payment',
      niche TEXT NOT NULL,
      niche_template TEXT,
      domain TEXT,
      staging_url TEXT,
      live_url TEXT,
      checkout_link TEXT,
      subscription_id TEXT,
      onboarding_data TEXT,
      support_tier TEXT DEFAULT 'tier1',
      edits_remaining INTEGER DEFAULT 0,
      edits_reset_at TEXT,
      launched_at TEXT,
      cancelled_at TEXT,
      cancellation_reason TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS interactions (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      lead_id TEXT NOT NULL,
      direction TEXT NOT NULL,
      channel TEXT NOT NULL,
      message_type TEXT NOT NULL,
      subject TEXT,
      body TEXT,
      status TEXT NOT NULL,
      reply_classification TEXT,
      objection_type TEXT,
      resend_message_id TEXT,
      sent_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS client_interactions (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      client_id TEXT NOT NULL,
      direction TEXT,
      channel TEXT,
      message_type TEXT,
      subject TEXT,
      body TEXT,
      status TEXT,
      support_tier TEXT,
      skill_version TEXT,
      human_approved INTEGER,
      resolved_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS deployments (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      client_id TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT NOT NULL,
      template_version TEXT,
      content_snapshot TEXT,
      preview_url TEXT,
      qa_results TEXT,
      data_isolation_ok INTEGER,
      human_approved INTEGER,
      human_approved_by TEXT,
      deployed_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS billing_events (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      client_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE,
      amount_cents INTEGER,
      currency TEXT DEFAULT 'usd',
      plan_at_event TEXT,
      provider_data TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      job_type TEXT NOT NULL,
      lead_id TEXT,
      client_id TEXT,
      status TEXT NOT NULL DEFAULT 'queued',
      attempts INTEGER DEFAULT 0,
      max_attempts INTEGER DEFAULT 3,
      run_at TEXT,
      started_at TEXT,
      completed_at TEXT,
      failed_at TEXT,
      error_message TEXT,
      skill_version TEXT,
      input_data TEXT,
      output_data TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS policy_checks (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      action_type TEXT NOT NULL,
      lead_id TEXT,
      client_id TEXT,
      interaction_id TEXT,
      rule_name TEXT NOT NULL,
      result TEXT NOT NULL,
      blocking_reason TEXT,
      override_by TEXT,
      skill_version TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS pipeline_events (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      lead_id TEXT,
      client_id TEXT,
      from_status TEXT,
      to_status TEXT,
      triggered_by TEXT,
      skill_version TEXT,
      decision_data TEXT,
      policy_check_result TEXT,
      human_approved INTEGER,
      human_approved_by TEXT,
      human_approved_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS skill_versions (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      skill_name TEXT NOT NULL,
      version TEXT NOT NULL,
      content_hash TEXT NOT NULL,
      deployed_by TEXT,
      notes TEXT,
      is_active INTEGER DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS system_config (
      id INTEGER PRIMARY KEY DEFAULT 1,
      current_phase INTEGER NOT NULL DEFAULT 2,
      email_approval_required INTEGER NOT NULL DEFAULT 1,
      demo_approval_required INTEGER NOT NULL DEFAULT 1,
      launch_approval_required INTEGER NOT NULL DEFAULT 1,
      active_niche TEXT NOT NULL DEFAULT 'hvac',
      active_cities TEXT NOT NULL DEFAULT '["Austin, TX"]',
      dodo_checkout_links TEXT DEFAULT '{}',
      maintenance_mode INTEGER DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)

  // Seed default system config if not exists
  const existing = sqlite.query('SELECT id FROM system_config WHERE id = 1').get()
  if (!existing) {
    sqlite.exec(`INSERT INTO system_config (id) VALUES (1)`)
  }

  // Migrate existing databases: add enrichment columns if missing
  const safeAddColumn = (table: string, col: string, type: string) => {
    try {
      sqlite.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${type}`)
    } catch {
      // Column already exists — ignore
    }
  }
  safeAddColumn('leads', 'email_source', 'TEXT')
  safeAddColumn('leads', 'email_confidence', 'TEXT')
  safeAddColumn('leads', 'email_status', "TEXT DEFAULT 'pending'")
  safeAddColumn('leads', 'enriched_at', 'TEXT')
  safeAddColumn('leads', 'enrichment_error', 'TEXT')

  // Add discovery columns to system_config
  safeAddColumn('system_config', 'checkout_links', "TEXT DEFAULT '{}'")

  safeAddColumn('system_config', 'discovery_enabled', 'INTEGER DEFAULT 1')
  safeAddColumn('system_config', 'discovery_batch_size', 'INTEGER DEFAULT 20')
  safeAddColumn('system_config', 'discovery_interval_hours', 'INTEGER DEFAULT 6')
  safeAddColumn('system_config', 'discovery_auto_approve', 'INTEGER DEFAULT 0')
  safeAddColumn('system_config', 'discovery_exclude_niches', "TEXT DEFAULT '[]'")
  safeAddColumn('system_config', 'discovery_priority_cities', "TEXT DEFAULT '[]'")
  safeAddColumn('system_config', 'discovery_last_run', 'TEXT')
  safeAddColumn('system_config', 'discovery_human_review_count', 'INTEGER DEFAULT 0')

  // Backfill priority_tier on existing leads
  sqlite.exec(`
    UPDATE leads SET priority_tier = CASE
      WHEN website_url IS NOT NULL AND phone IS NOT NULL THEN 'hot'
      WHEN website_url IS NOT NULL THEN 'warm'
      ELSE 'low'
    END
    WHERE priority_tier IS NULL
  `)

  // Migrate dodo_checkout_links -> checkout_links if old column has data
  try {
    const oldConfig = sqlite.query("SELECT dodo_checkout_links FROM system_config WHERE id = 1").get() as any
    if (oldConfig?.dodo_checkout_links && oldConfig.dodo_checkout_links !== '{}') {
      const newConfig = sqlite.query("SELECT checkout_links FROM system_config WHERE id = 1").get() as any
      if (!newConfig?.checkout_links || newConfig.checkout_links === '{}') {
        sqlite.exec(`UPDATE system_config SET checkout_links = dodo_checkout_links WHERE id = 1`)
      }
    }
  } catch {
    // Columns may not exist yet — ignore
  }

  // ── Market universe tables ──────────────────────────────────
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS niches (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      name TEXT NOT NULL UNIQUE,
      vertical TEXT NOT NULL,
      search_terms TEXT NOT NULL DEFAULT '[]',
      revenue_estimate TEXT NOT NULL DEFAULT 'moderate',
      ticket_size TEXT DEFAULT 'moderate',
      repeat_need TEXT DEFAULT 'occasional',
      urgency TEXT DEFAULT 'moderate',
      owner_operated_fit TEXT DEFAULT 'moderate',
      franchise_risk TEXT DEFAULT 'moderate',
      compliance_risk TEXT DEFAULT 'low',
      template_status TEXT DEFAULT 'none',
      hook_status TEXT DEFAULT 'none',
      status TEXT NOT NULL DEFAULT 'active',
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cities (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      tier INTEGER NOT NULL,
      population INTEGER,
      population_band TEXT,
      growth_signal TEXT DEFAULT 'flat',
      region TEXT,
      business_density_signal TEXT DEFAULT 'moderate',
      competition_bias TEXT DEFAULT 'moderate',
      timezone TEXT,
      status TEXT NOT NULL DEFAULT 'active',
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(city, state)
    );
  `)

  // ── Niche City Pairs table ──────────────────────────────────
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS niche_city_pairs (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      niche_id TEXT,
      city_id TEXT,
      pair_key TEXT,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      niche TEXT NOT NULL,
      maps_count INTEGER,
      review_velocity INTEGER,
      ad_count INTEGER,
      agency_pages INTEGER,
      weak_site_pct INTEGER,
      contactable_pct INTEGER,
      economic_signal TEXT,
      revenue_estimate TEXT,
      template_status TEXT,
      hook_status TEXT,
      demand_score INTEGER,
      competition_score INTEGER,
      weakness_score INTEGER,
      contact_score INTEGER,
      revenue_score INTEGER,
      template_bonus INTEGER,
      risk_penalty INTEGER,
      total_score INTEGER,
      status TEXT NOT NULL DEFAULT 'candidate',
      validation_leads INTEGER,
      validation_contactable_pct INTEGER,
      validation_weak_pct INTEGER,
      saturation_result TEXT,
      sprint_start TEXT,
      sprint_reply_rate INTEGER,
      sprint_result TEXT,
      notes TEXT,
      evaluated_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)

  safeAddColumn('niche_city_pairs', 'niche_id', 'TEXT')
  safeAddColumn('niche_city_pairs', 'city_id', 'TEXT')
  safeAddColumn('niche_city_pairs', 'pair_key', 'TEXT')
  safeAddColumn('niche_city_pairs', 'template_status', 'TEXT')
  safeAddColumn('niche_city_pairs', 'hook_status', 'TEXT')
  safeAddColumn('niche_city_pairs', 'template_bonus', 'INTEGER')
  safeAddColumn('niche_city_pairs', 'risk_penalty', 'INTEGER')
  safeAddColumn('niche_city_pairs', 'saturation_result', 'TEXT')
  sqlite.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_niches_name ON niches(name);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_cities_city_state ON cities(city, state);
    DROP INDEX IF EXISTS idx_niche_city_pairs_pair_key;
    CREATE UNIQUE INDEX IF NOT EXISTS idx_niche_city_pairs_pair_key ON niche_city_pairs(pair_key);
  `)

  // Add pair FK to leads table
  safeAddColumn('leads', 'niche_city_pair_id', 'TEXT')

  sqlite.close()
  console.log(`Database initialized at ${dbPath}`)
}
