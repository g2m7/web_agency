import type { LeadStatus, ClientStatus, TransitionRule } from '../types'

export const LEAD_TRANSITIONS: TransitionRule[] = [
  { from: 'new', to: 'replied_interested', trigger: 'Owner requests a preview', skill: null, policyCheck: '—', humanGate: 'Operator verifies request' },
  { from: 'new', to: 'archived', trigger: 'Request closed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'replied_interested', to: 'demo_sent', trigger: 'Operator sends reviewed preview', skill: null, policyCheck: 'Verify interest and client isolation', humanGate: 'Operator reviews preview' },
  { from: 'replied_interested', to: 'archived', trigger: 'Request closed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'demo_sent', to: 'paid', trigger: 'Deposit confirmed', skill: null, policyCheck: '—', humanGate: 'Operator reconciles invoice' },
  { from: 'demo_sent', to: 'lost', trigger: 'Request closed without sale', skill: null, policyCheck: '—', humanGate: '—' },
]

export const CLIENT_TRANSITIONS: { from: ClientStatus; to: ClientStatus; trigger: string; humanGate: string }[] = [
  { from: 'pending_payment', to: 'onboarding', trigger: 'Payment confirmed', humanGate: '—' },
  { from: 'onboarding', to: 'active', trigger: 'Site launched', humanGate: 'Human reviews before launch (never removed)' },
  { from: 'active', to: 'active', trigger: 'Retained (monthly)', humanGate: '—' },
  { from: 'active', to: 'payment_failed', trigger: 'Renewal failed', humanGate: '—' },
  { from: 'payment_failed', to: 'grace_period', trigger: 'Grace period entered', humanGate: '—' },
  { from: 'payment_failed', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'grace_period', to: 'suspended', trigger: 'Grace period expired', humanGate: '—' },
  { from: 'grace_period', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'suspended', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'suspended', to: 'cancelled', trigger: 'Final cancellation', humanGate: 'Human handles cancellation' },
  { from: 'active', to: 'cancelled', trigger: 'Client cancels', humanGate: 'Human handles cancellation' },
]

export function isValidLeadTransition(from: LeadStatus, to: LeadStatus): boolean {
  return LEAD_TRANSITIONS.some((t) => t.from === from && t.to === to)
}

export function isValidClientTransition(from: ClientStatus, to: ClientStatus): boolean {
  return CLIENT_TRANSITIONS.some((t) => t.from === from && t.to === to)
}

export function getLeadTransition(from: LeadStatus, to: LeadStatus): TransitionRule | undefined {
  return LEAD_TRANSITIONS.find((t) => t.from === from && t.to === to)
}
