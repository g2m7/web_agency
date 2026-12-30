import type { DbClient } from '../db'
import type { LeadStatus, ClientStatus } from '../types'
import { isValidLeadTransition, isValidClientTransition } from './states'

interface TransitionOptions {
  triggeredBy: string
  skillVersion?: string
  decisionData?: Record<string, unknown>
}

export async function transitionLead(
  db: DbClient,
  leadId: string,
  fromStatus: LeadStatus,
  toStatus: LeadStatus,
  options: TransitionOptions,
): Promise<{ success: boolean; reason?: string }> {
  if (!isValidLeadTransition(fromStatus, toStatus)) {
    return { success: false, reason: `Invalid transition: ${fromStatus} -> ${toStatus}` }
  }

  await db.update({
    collection: 'leads',
    id: leadId,
    data: { status: toStatus },
  })

  await db.create({
    collection: 'pipeline-events',
    data: {
      lead: leadId,
      from_status: fromStatus,
      to_status: toStatus,
      triggered_by: options.triggeredBy,
      skill_version: options.skillVersion ?? '',
      decision_data: options.decisionData ?? {},
      policy_check_result: 'pass',
      human_approved: true,
    },
  })

  return { success: true }
}

export async function transitionClient(
  db: DbClient,
  clientId: string,
  fromStatus: ClientStatus,
  toStatus: ClientStatus,
  options: TransitionOptions,
): Promise<{ success: boolean; reason?: string }> {
  if (!isValidClientTransition(fromStatus, toStatus)) {
    return { success: false, reason: `Invalid transition: ${fromStatus} -> ${toStatus}` }
  }

  await db.update({
    collection: 'clients',
    id: clientId,
    data: { status: toStatus },
  })

  await db.create({
    collection: 'pipeline-events',
    data: {
      client: clientId,
      from_status: fromStatus,
      to_status: toStatus,
      triggered_by: options.triggeredBy,
      skill_version: options.skillVersion ?? '',
      decision_data: options.decisionData ?? {},
      policy_check_result: 'pass',
    },
  })

  return { success: true }
}
