import { Hono } from 'hono'
import { getDb } from '../../db'

export const deployWebhook = new Hono()

// VPS deploy status callback
// Called by the deploy script after rsync/copy completes
deployWebhook.post('/', async (c) => {
  const db = getDb()
  const body = await c.req.json()

  const deploymentId = body.deployment_id
  const deployStatus = body.status // 'success' | 'failed'

  if (!deploymentId) {
    return c.json({ status: 'no_deployment_id' })
  }

  try {
    const deployment = await db.findByID({ collection: 'deployments', id: deploymentId })

    const statusMap: Record<string, string> = {
      success: 'live',
      failed: 'failed',
    }

    const newStatus = statusMap[deployStatus] ?? deployment.status
    const previewUrl = body.preview_url

    await db.update({
      collection: 'deployments',
      id: deploymentId,
      data: {
        status: newStatus,
        ...(previewUrl ? { preview_url: previewUrl } : {}),
        ...(newStatus === 'live' ? { deployed_at: new Date().toISOString() } : {}),
      },
    })

    return c.json({ status: 'processed' })
  } catch {
    return c.json({ status: 'deployment_not_found' }, 404)
  }
})
