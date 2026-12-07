import type { DbClient } from '../db'

export async function isAlreadyProcessed(db: DbClient, collection: 'billing-events' | 'client-interactions' | 'interactions' | 'jobs', idempotencyKey: string): Promise<boolean> {
  const existing = await db.find({
    collection,
    where: { idempotency_key: { equals: idempotencyKey } },
    limit: 1,
  })
  return existing.totalDocs > 0
}
