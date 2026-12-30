import type { LeadStatus, ClientStatus, TransitionRule } from '../types'

export const LEAD_TRANSITIONS: TransitionRule[] = [
  { from: 'new', to: 'scored', trigger: 'Lead scored', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'new', to: 'contacted', trigger: 'Lead contacted', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'new', to: 'replied_interested', trigger: 'Lead replied', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'new', to: 'archived', trigger: 'Lead closed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'scored', to: 'contacted', trigger: 'Lead contacted', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'scored', to: 'archived', trigger: 'Lead closed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'contacted', to: 'replied_interested', trigger: 'Lead replied', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'contacted', to: 'replied_objection', trigger: 'Lead objected', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'contacted', to: 'lost', trigger: 'Lead closed without sale', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'replied_interested', to: 'demo_sent', trigger: 'Sample sent', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'replied_interested', to: 'paid', trigger: 'Payment confirmed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'replied_interested', to: 'archived', trigger: 'Lead closed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'demo_sent', to: 'paid', trigger: 'Payment confirmed', skill: null, policyCheck: '—', humanGate: '—' },
  { from: 'demo_sent', to: 'lost', trigger: 'Lead closed without sale', skill: null, policyCheck: '—', humanGate: '—' },
]

export const CLIENT_TRANSITIONS: { from: ClientStatus; to: ClientStatus; trigger: string; humanGate: string }[] = [
  { from: 'pending_payment', to: 'onboarding', trigger: 'Payment confirmed', humanGate: '—' },
  { from: 'onboarding', to: 'active', trigger: 'Client active', humanGate: '—' },
  { from: 'active', to: 'active', trigger: 'Renewed', humanGate: '—' },
  { from: 'active', to: 'payment_failed', trigger: 'Renewal failed', humanGate: '—' },
  { from: 'payment_failed', to: 'grace_period', trigger: 'Grace period entered', humanGate: '—' },
  { from: 'payment_failed', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'grace_period', to: 'suspended', trigger: 'Grace period expired', humanGate: '—' },
  { from: 'grace_period', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'suspended', to: 'active', trigger: 'Payment recovered', humanGate: '—' },
  { from: 'suspended', to: 'cancelled', trigger: 'Cancelled', humanGate: '—' },
  { from: 'active', to: 'cancelled', trigger: 'Client cancelled', humanGate: '—' },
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
