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

    // 7. Deploy to VPS preview path
    let previewUrl: string | undefined
    try {
      previewUrl = await deployToVPS(slug, join(buildDir, 'out'))
    } catch (err) {
      console.warn(`[demo] VPS deploy skipped:`, err)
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

// ─── VPS Deploy ─────────────────────────────────────────────
// Copies the static export to the VPS preview directory.
// Served as static files by Nginx.

async function deployToVPS(slug: string, distDir: string): Promise<string> {
  const previewPath = process.env.VPS_PREVIEW_PATH || join(process.cwd(), 'data', 'previews')
  const deployPath = join(previewPath, slug)
  const previewDomain = process.env.PREVIEW_DOMAIN || 'preview.localhost'

  const { existsSync, mkdirSync, cpSync } = await import('node:fs')

  if (!existsSync(distDir)) {
    throw new Error(`Build output not found: ${distDir}`)
  }

  mkdirSync(deployPath, { recursive: true })
  cpSync(distDir, deployPath, { recursive: true })

  const previewUrl = `https://${slug}.${previewDomain}`
  console.log(`[demo] Deployed to VPS: ${previewUrl} (${deployPath})`)
  return previewUrl
}

