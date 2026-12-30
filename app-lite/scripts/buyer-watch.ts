import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  appendAlertsToMarkdown,
  buildFacebookDigestMessage,
  formatAlertLine,
  loadWatchState,
  pollAllSources,
  saveWatchState,
  sendTelegramChunks,
  type BuyerWatchConfig,
} from '../src/services/buyer-watch'

const APP_ROOT = resolve(import.meta.dir, '..')
const CONFIG_PATH = resolve(APP_ROOT, 'data/buyer-watch.config.json')
const STATE_PATH = resolve(APP_ROOT, 'data/buyer-watch-state.json')
const ALERTS_MD_PATH = resolve(APP_ROOT, 'data/buyer-alerts.md')

const args = new Set(process.argv.slice(2))
const dryRun = args.has('--dry-run')
const digestOnly = args.has('--digest')
const loopMode = args.has('--loop')

function getIntervalMinutes(): number {
  const idx = process.argv.indexOf('--interval')
  if (idx !== -1 && process.argv[idx + 1]) {
    const parsed = Number(process.argv[idx + 1])
    if (Number.isFinite(parsed) && parsed >= 2) return parsed
  }
  return 15
}

function loadConfig(): BuyerWatchConfig {
  return JSON.parse(readFileSync(CONFIG_PATH, 'utf-8')) as BuyerWatchConfig
}

async function runDigest(config: BuyerWatchConfig): Promise<void> {
  const message = buildFacebookDigestMessage(config)
  console.log(message)

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
  if (!dryRun && token && chatId) {
    const sent = await sendTelegramChunks(message, token, chatId)
    console.log(`\nSent Facebook digest to Telegram (${sent} message${sent === 1 ? '' : 's'}).`)
  } else if (!dryRun) {
    console.log('\n[Telegram not configured] Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to app-lite/.env to push to Telegram.')
  }
}

async function runPoll(config: BuyerWatchConfig): Promise<void> {
  const state = loadWatchState(STATE_PATH)
  const seen = new Set(state.seenIds)

  const startedAt = new Date().toISOString()
  const { alerts, errors, fetchedCount } = await pollAllSources(config, { seenIds: seen })

  console.log(`[${startedAt}] Scanned ${fetchedCount} posts -> ${alerts.length} new buyer lead(s).`)
  if (errors.length > 0) {
    console.warn(`Source warnings (${errors.length}):`)
    for (const err of errors) console.warn(`  - ${err}`)
  }

  if (alerts.length === 0) return

  const formatted = alerts.map(formatAlertLine).join('\n\n---\n\n')
  console.log('\n' + formatted + '\n')

  if (dryRun) {
    console.log('[dry-run] State, markdown inbox, and Telegram skipped.')
    return
  }

  appendAlertsToMarkdown(ALERTS_MD_PATH, alerts)
  for (const a of alerts) seen.add(a.id || a.url)
  saveWatchState(STATE_PATH, { seenIds: Array.from(seen), lastRunAt: startedAt })
  console.log(`Saved to ${ALERTS_MD_PATH}`)

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
  if (token && chatId) {
    try {
      const header = `Buyer-Intent Leads (${alerts.length} new)\n\n`
      const sent = await sendTelegramChunks(header + formatted, token, chatId)
      console.log(`Pushed to Telegram (${sent} message${sent === 1 ? '' : 's'}).`)
    } catch (err) {
      console.error('Telegram push failed:', err instanceof Error ? err.message : String(err))
    }
  } else {
    console.log('[Telegram not configured] Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to app-lite/.env to enable push alerts.')
  }
}

async function main(): Promise<void> {
  const config = loadConfig()
  if (digestOnly) {
    await runDigest(config)
    return
  }

  await runPoll(config)

  if (loopMode) {
    const minutes = getIntervalMinutes()
    console.log(`Loop active: polling every ${minutes} minute(s). Press Ctrl+C to stop.`)
    setInterval(() => {
      runPoll(loadConfig()).catch((err) => {
        console.error('Poll cycle failed:', err instanceof Error ? err.message : String(err))
      })
    }, minutes * 60 * 1000)
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err))
  process.exit(1)
})
