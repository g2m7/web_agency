// ─── VPS Deploy Service ─────────────────────────────────────
// Deploys static site builds to the VPS via local file copy
// (or rsync/scp when running remotely). Served by Nginx.

import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

interface DeployParams {
  slug: string
  sourceDir: string
  type: 'preview' | 'production'
}

/**
 * Deploy a static site build to the VPS.
 * 
 * Preview deploys go to VPS_PREVIEW_PATH (e.g., /var/www/previews/client-slug/)
 * Production deploys go to VPS_DEPLOY_PATH (e.g., /var/www/clients/client-slug/)
 * 
 * Both are served as static files by Nginx server blocks.
 */
export async function deployToVPS(params: DeployParams): Promise<string> {
  const basePath = params.type === 'preview'
    ? process.env.VPS_PREVIEW_PATH || join(process.cwd(), 'data', 'previews')
    : process.env.VPS_DEPLOY_PATH || join(process.cwd(), 'data', 'clients')

  const deployPath = join(basePath, params.slug)

  if (!existsSync(params.sourceDir)) {
    throw new Error(`Source directory not found: ${params.sourceDir}`)
  }

  // Create deploy directory and copy static files
  mkdirSync(deployPath, { recursive: true })
  cpSync(params.sourceDir, deployPath, { recursive: true })

  console.log(`[deploy] Deployed "${params.slug}" to ${deployPath}`)

  return deployPath
}

/**
 * Build the preview URL for a deployed site.
 * Uses the agency domain's preview subdomain pattern.
 */
export function buildPreviewUrl(slug: string): string {
  const previewDomain = process.env.PREVIEW_DOMAIN || 'preview.localhost'
  return `https://${slug}.${previewDomain}`
}

/**
 * Build the production URL for a deployed client site.
 */
export function buildProductionUrl(domain: string): string {
  return `https://${domain}`
}
