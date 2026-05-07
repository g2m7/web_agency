import type { PageConfig } from "./block-types";
import type { NicheSlug } from "./content";

/**
 * Niche-specific page configurations.
 *
 * Each niche gets a PageConfig optimized for its industry:
 * - HVAC → emergency CTA prominent, trust stats, service area map
 * - Pool Services → before/after visual, seasonal messaging, gallery
 * - Auto Detailing → gallery-heavy, before/after, packages focus
 * - Chiropractor → booking CTA, testimonials prominent, FAQ for trust
 * - Dog Grooming → warm/emotional, pricing visible, gallery, booking
 */

export const nicheConfigs: Record<NicheSlug, { label: string; config: PageConfig }> = {
  hvac: {
    label: "HVAC",
    config: {
      nav: "nav.transparent-overlay",
      sections: [
        "hero.dark-gradient",        // Emergency CTA above fold
        "utility.stats-bar",          // Trust stats (years, homes, rating)
        "services.icon-grid",         // Core services
        "about.split-stats",          // About + credentials
        "cta.gradient-banner",        // Schedule service CTA
        "testimonials.card-grid",     // Social proof
        "faq.accordion",             // Common questions
        "contact.map-split",          // Service area + contact form
      ],
      footer: "footer.multi-column",
    },
  },

  "pool-services": {
    label: "Pool Services",
    config: {
      nav: "nav.transparent-overlay",
      sections: [
        "hero.split-image",           // Pool hero with visual
        "services.icon-grid",         // Service breakdown
        "utility.before-after",       // Before/after pool cleanups
        "utility.stats-bar",          // Pools serviced, years, rating
        "testimonials.card-grid",     // Customer stories
        "cta.gradient-banner",        // Get a quote CTA
        "about.split-stats",          // Company story
        "faq.accordion",             // Pool maintenance FAQs
        "contact.cards",             // Contact options
      ],
      footer: "footer.multi-column",
    },
  },

  "auto-detailing": {
    label: "Auto Detailing",
    config: {
      nav: "nav.simple-sticky",
      sections: [
        "hero.dark-gradient",         // Dark/premium aesthetic for auto
        "utility.before-after",       // Before/after transformations
        "services.card-grid",         // Package tiers
        "utility.stats-bar",          // Cars detailed, years, rating
        "testimonials.single-feature",// Featured review with photo
        "utility.gallery",           // Work gallery
        "cta.gradient-banner",        // Book your detail
        "faq.accordion",             // Detailing FAQs
        "contact.form-embedded",     // Booking form
      ],
      footer: "footer.minimal",
    },
  },

  chiropractor: {
    label: "Chiropractor",
    config: {
      nav: "nav.centered",
      sections: [
        "hero.light-minimal",         // Clean, calming health aesthetic
        "services.icon-grid",         // Treatment types
        "about.split-stats",          // Doctor credentials + stats
        "testimonials.card-grid",     // Patient stories (trust-critical)
        "utility.process-steps",      // What to expect (first visit flow)
        "cta.light-box",             // Book appointment CTA
        "faq.side-nav",              // Detailed FAQ (insurance, safety)
        "contact.map-split",          // Office location + form
      ],
      footer: "footer.multi-column",
    },
  },

  "dog-grooming": {
    label: "Dog Grooming",
    config: {
      nav: "nav.simple-sticky",
      sections: [
        "hero.split-image",           // Happy dog hero image
        "services.card-grid",         // Services with pricing hints
        "utility.stats-bar",          // Dogs groomed, years, rating
        "utility.gallery",           // Gallery of groomed dogs
        "testimonials.card-grid",     // Pet parent reviews
        "cta.gradient-banner",        // Book a grooming CTA
        "faq.accordion",             // Grooming FAQs
        "contact.cards",             // Contact + booking
      ],
      footer: "footer.minimal",
    },
  },
};

/**
 * Get the PageConfig for a niche, falling back to default.
 */
export function getNicheConfig(slug: NicheSlug): PageConfig {
  return nicheConfigs[slug]?.config ?? nicheConfigs.hvac.config;
}
