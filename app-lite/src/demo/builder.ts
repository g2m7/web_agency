// ─── Demo Builder ────────────────────────────────────────────
// Orchestrates: content generation → write content.json → astro build → deploy
// This is called by the handleDemoBuild job handler.

import { writeFileSync, mkdirSync, existsSync, cpSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { type DemoContent, validateContent, checkDataIsolation, generateSlug } from './content-schema'
import { generateContentWithAI, type LeadData } from './content-generator'

export interface BuildResult {
  success: boolean
  slug: string
  previewUrl?: string
  contentSnapshot: DemoContent
  dataIsolation: { passed: boolean; issues: string[] }
  buildTimeMs: number
  error?: string
}

const TEMPLATES_DIR = resolve(process.cwd(), '..', 'templates')
const BUILDS_DIR = resolve(process.cwd(), 'data', 'builds')

export async function buildDemo(lead: LeadData): Promise<BuildResult> {
  const startTime = Date.now()
  const slug = generateSlug(lead.businessName, lead.city)
  const buildDir = join(BUILDS_DIR, slug)

  try {
    // 1. Generate content
    console.log(`[demo] Generating content for "${lead.businessName}"...`)
    const content = await generateContentWithAI(lead)

    // 2. Validate content
    if (!validateContent(content)) {
      return {
        success: false,
        slug,
        contentSnapshot: content,
        dataIsolation: { passed: false, issues: ['Content validation failed'] },
        buildTimeMs: Date.now() - startTime,
        error: 'Generated content failed schema validation',
      }
    }

    // 3. Data isolation check
    const isolation = checkDataIsolation(content, lead.businessName)
    if (!isolation.passed) {
      console.warn(`[demo] Data isolation issues: ${isolation.issues.join(', ')}`)
      // Don't fail — flag it for human review
    }

    // 4. Prepare build directory
    if (existsSync(buildDir)) rmSync(buildDir, { recursive: true })
    mkdirSync(buildDir, { recursive: true })

    // Copy template into build dir
    if (!existsSync(TEMPLATES_DIR)) {
      return {
        success: false,
        slug,
        contentSnapshot: content,
        dataIsolation: isolation,
        buildTimeMs: Date.now() - startTime,
        error: `Template directory not found: ${TEMPLATES_DIR}`,
      }
    }

    cpSync(TEMPLATES_DIR, buildDir, { recursive: true })

    // 5. Write content.json
    const contentPath = join(buildDir, 'data', 'content.json')
    mkdirSync(join(buildDir, 'data'), { recursive: true })
    writeFileSync(contentPath, JSON.stringify(content, null, 2), 'utf-8')
    console.log(`[demo] Wrote content.json to ${contentPath}`)

    // 6. Run Next.js build
    console.log(`[demo] Building static site for "${slug}"...`)
    const buildProc = Bun.spawn(['bun', 'run', 'build'], {
      cwd: buildDir,
      stdout: 'pipe',
      stderr: 'pipe',
      env: { ...process.env, NODE_ENV: 'production' },
    })

    const exitCode = await buildProc.exited
    if (exitCode !== 0) {
      const stderr = await new Response(buildProc.stderr).text()
      return {
        success: false,
        slug,
        contentSnapshot: content,
        dataIsolation: isolation,
        buildTimeMs: Date.now() - startTime,
        error: `Next.js build failed (exit ${exitCode}): ${stderr.slice(0, 500)}`,
      }
    }

    console.log(`[demo] Build complete for "${slug}" in ${Date.now() - startTime}ms`)

    // 7. Deploy to Cloudflare Pages (if wrangler is configured)
    let previewUrl: string | undefined
    try {
      previewUrl = await deployToCloudflare(slug, join(buildDir, 'out'))
    } catch (err) {
      console.warn(`[demo] Cloudflare deploy skipped:`, err)
      // Not fatal — the static files are still built locally
    }

    return {
      success: true,
      slug,
      previewUrl,
      contentSnapshot: content,
      dataIsolation: isolation,
      buildTimeMs: Date.now() - startTime,
    }
  } catch (error) {
    return {
      success: false,
      slug,
      contentSnapshot: {} as DemoContent,
      dataIsolation: { passed: false, issues: ['Build process crashed'] },
      buildTimeMs: Date.now() - startTime,
      error: error instanceof Error ? error.message : String(error),
    }
  }
}

// ─── Cloudflare Pages Deploy ────────────────────────────────
// Uses wrangler CLI to deploy the dist/ folder as a Pages project.
// Requires CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID env vars.

async function deployToCloudflare(slug: string, distDir: string): Promise<string> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_API_TOKEN
  const projectName = process.env.CF_PAGES_PROJECT || 'agency-demos'

  if (!accountId || !apiToken) {
    throw new Error('Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN')
  }

  console.log(`[demo] Deploying "${slug}" to Cloudflare Pages...`)

  const proc = Bun.spawn(
    ['bunx', 'wrangler', 'pages', 'deploy', distDir, '--project-name', projectName, '--branch', slug],
    {
      stdout: 'pipe',
      stderr: 'pipe',
      env: {
        ...process.env,
        CLOUDFLARE_ACCOUNT_ID: accountId,
        CLOUDFLARE_API_TOKEN: apiToken,
      },
    }
  )

  const exitCode = await proc.exited
  const stdout = await new Response(proc.stdout).text()

  if (exitCode !== 0) {
    const stderr = await new Response(proc.stderr).text()
    throw new Error(`Wrangler deploy failed: ${stderr.slice(0, 300)}`)
  }

  // Extract URL from wrangler output
  const urlMatch = stdout.match(/https:\/\/[^\s]+\.pages\.dev/)
  const previewUrl = urlMatch?.[0] || `https://${slug}.${projectName}.pages.dev`

  console.log(`[demo] Deployed: ${previewUrl}`)
  return previewUrl
}
