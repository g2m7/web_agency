import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for managed website services.",
};

const sections = [
  {
    title: "1. Service Provider",
    body: `These Terms govern services provided by the Agency ("Agency", "we", "us") to the customer named at checkout or in written acceptance ("Client", "you").`,
  },
  {
    title: "2. Service Scope",
    body: `The Agency provides managed website services for local businesses. Services may include, depending on the selected plan:\n\n- Website setup from an approved template or component library\n- Static website hosting\n- Basic SSL setup\n- Minor content updates within the selected plan limits\n- Analytics visibility\n- Optional AI chat assistant setup where included\n- Support according to the selected plan\n\nThe selected plan, monthly service rate, commitment length, upfront commitment total, included page count, edit allowance, and support window are confirmed at checkout, invoice, payment link, or in writing.`,
  },
  {
    title: "3. What Is Not Included",
    body: `Unless separately agreed in writing, the service does not include:\n\n- Custom software development\n- Unlimited revisions\n- Paid ad management\n- Full SEO campaigns or ranking guarantees\n- Revenue, lead-volume, or search-ranking guarantees\n- Client email hosting or management of MX records\n- Legal, tax, medical, or regulated-industry compliance advice\n- Ongoing work after the committed term ends if renewal payment is delinquent`,
  },
  {
    title: "4. Payment and Billing",
    body: `Services are monthly-priced and billed upfront for the selected 6- or 12-month commitment through the checkout provider, invoice, payment link, or bank-transfer method shown at purchase.\n\nThe first payment must clear before production launch unless the Agency grants a written exception.\n\nAutomatic recurring billing applies only if the selected payment provider supports it and the Client accepts it in writing. Otherwise, renewal is handled by a new payment link, invoice, or transfer request before the committed term ends. Failed or missing renewal payments may pause nonessential work and may lead to suspension.`,
  },
  {
    title: "5. Cancellation",
    body: `The Client may stop future renewal by contacting support or using the payment provider\u2019s customer portal if available.\n\nCancellation stops future renewal after the committed term. It does not create a refund for work already delivered or for the active committed term unless the Agency grants a written exception.`,
  },
  {
    title: "6. Refunds",
    body: `Payments are generally non-refundable once work has started or service access has been provided. Prepaid service remains available through the active committed term unless there is abuse, nonpayment for renewal, security risk, or a written exception.\n\nAny refund exception must be approved by a human operator and recorded in writing.`,
  },
  {
    title: "7. Client Responsibilities",
    body: `The Client is responsible for providing accurate:\n\n- Business name and contact details\n- Service list\n- Service areas\n- Logo and brand assets if available\n- Photos or permission to use public business images\n- Testimonials or review excerpts they are allowed to use\n- Domain access or DNS changes when required\n\nIf the Client does not provide requested materials within 72 hours, the Agency may proceed using publicly available business information and clearly noted assumptions.`,
  },
  {
    title: "8. Content and Asset Rights",
    body: `The Client owns the business-specific content and assets they provide.\n\nThe Agency retains ownership of its templates, code framework, component library, processes, prompts, internal tooling, and reusable design system.\n\nThe Client grants the Agency permission to use provided and publicly available business materials solely to deliver, host, maintain, and support the Client\u2019s website.`,
  },
  {
    title: "9. Domain and Hosting",
    body: `Client-owned domains are the default. The Client remains responsible for domain registration, renewal, and registrar access.\n\nAfter cancellation or non-renewal, hosted service remains available until the active committed term ends, followed by a 7-calendar-day grace period unless there is abuse, security risk, or a written exception. After that period, the Agency may remove hosted files and staging previews.`,
  },
  {
    title: "10. Data Isolation",
    body: `The Agency maintains strict client data isolation. Client content, records, demos, reports, and business materials must not be mixed with another client\u2019s materials.`,
  },
  {
    title: "11. Acceptable Use",
    body: `The Client may not use the service for unlawful, deceptive, abusive, infringing, or malicious activity.\n\nThe Agency may refuse or suspend work that creates legal, security, reputational, or operational risk.`,
  },
  {
    title: "12. No Guarantees",
    body: `The Agency does not guarantee revenue, search rankings, traffic, lead volume, conversion rate, uptime perfection, or specific business outcomes.\n\nThe service is provided on a commercially reasonable, managed-service basis.`,
  },
  {
    title: "13. Limitation of Liability",
    body: `To the maximum extent permitted by applicable law, the Agency\u2019s liability is limited to one month of service fees calculated from the Client\u2019s selected monthly service rate.\n\nThe Agency is not liable for indirect, incidental, consequential, special, punitive, or lost-profit damages.`,
  },
  {
    title: "14. Disputes and Escalation",
    body: `Routine support is handled by email.\n\nBilling disputes, legal threats, angry escalation messages, or unusual risk issues are escalated to a human operator.`,
  },
  {
    title: "15. Changes to These Terms",
    body: `The Agency may update these Terms from time to time. Material changes should be communicated before they apply to existing active subscriptions.`,
  },
  {
    title: "16. Acceptance",
    body: `By completing checkout, approving a plan in writing, or continuing to use the service, the Client accepts these Terms.`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white py-16 px-4">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Effective date: upon checkout or written acceptance
        </p>

        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                {s.title}
              </h2>
              <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {s.body}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-16 pt-8 border-t border-gray-200 text-xs text-gray-400">
          This is a business template, not legal advice. Have a qualified lawyer
          review before relying on it at scale.
        </footer>
      </div>
    </main>
  );
}
