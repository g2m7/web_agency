import type { DemoContent } from "@/lib/types";
import { resolvePage, type PageConfig, type BlockDef } from "@/lib/block-types";
import { registry } from "@/components/blocks/registry";
import { getContent } from "@/lib/content";

interface PageAssemblerProps {
  content?: DemoContent;
  config: PageConfig;
}

export function PageAssembler({ content, config }: PageAssemblerProps) {
  const data = content ?? getContent();
  const resolved = resolvePage(registry, config);

  return (
    <>
      {resolved.nav && <resolved.nav.component content={data} />}
      <main>
        {resolved.sections.map((block: BlockDef) => (
          <block.component key={block.id} content={data} />
        ))}
      </main>
      {resolved.footer && <resolved.footer.component content={data} />}
    </>
  );
}

export const defaultConfig: PageConfig = {
  nav: "nav.transparent-overlay",
  sections: [
    "hero.dark-gradient",
    "services.icon-grid",
    "about.split-stats",
    "cta.gradient-banner",
    "testimonials.card-grid",
    "faq.accordion",
    "contact.cards",
  ],
  footer: "footer.multi-column",
};

export const minimalConfig: PageConfig = {
  nav: "nav.simple-sticky",
  sections: [
    "hero.light-minimal",
    "services.card-grid",
    "testimonials.card-grid",
    "faq.accordion",
    "cta.light-box",
    "contact.form-embedded",
  ],
  footer: "footer.minimal",
};

export const premiumConfig: PageConfig = {
  nav: "nav.sidebar-drawer",
  sections: [
    "hero.split-image",
    "utility.logo-cloud",
    "services.tabs",
    "utility.process-steps",
    "about.split-stats",
    "cta.gradient-banner",
    "testimonials.single-feature",
    "utility.gallery",
    "faq.side-nav",
    "contact.map-split",
  ],
  footer: "footer.multi-column",
};

export const landingConfig: PageConfig = {
  nav: "nav.centered",
  sections: [
    "hero.dark-gradient",
    "utility.logo-cloud",
    "utility.stats-bar",
    "services.icon-grid",
    "utility.before-after",
    "testimonials.marquee",
    "cta.gradient-banner",
    "utility.pricing-table",
    "faq.accordion",
    "contact.cards",
  ],
  footer: "footer.multi-column",
};

export const animatedConfig: PageConfig = {
  nav: "nav.transparent-overlay",
  sections: [
    "hero.magic",
    "utility.animated-stats",
    "services.beam-cards",
    "about.ticker-stats",
    "cta.shimmer",
    "testimonials.fade",
    "utility.shine-pricing",
    "faq.accordion",
    "contact.animated",
  ],
  footer: "footer.gradient",
};

export const motionConfig: PageConfig = {
  nav: "nav.app",
  sections: [
    "hero.slide",
    "services.glow-cards",
    "testimonials.carousel",
    "about.stat-cards",
    "cta.morphing",
    "services.stacked",
    "contact.form-advanced",
  ],
  footer: "footer.gradient",
};

export const waitlistConfig: PageConfig = {
  nav: "nav.simple-sticky",
  sections: [
    "hero.waitlist",
    "utility.logo-cloud",
    "services.feature-grid",
    "testimonials.trust",
    "utility.shine-pricing",
    "faq.two-column",
  ],
  footer: "footer.compact",
};

export const showcaseConfig: PageConfig = {
  nav: "nav.sidebar-drawer",
  sections: [
    "hero.meteor",
    "utility.retro-steps",
    "services.bento",
    "testimonials.interactive",
    "cta.floating",
    "utility.feature-showcase",
    "services.scroll-reveal",
    "utility.animated-stats",
    "contact.animated",
  ],
  footer: "footer.gradient",
};

export const allConfigs: Record<string, { label: string; config: PageConfig }> = {
  default: { label: "Default", config: defaultConfig },
  minimal: { label: "Minimal", config: minimalConfig },
  premium: { label: "Premium", config: premiumConfig },
  landing: { label: "Landing", config: landingConfig },
  animated: { label: "Animated", config: animatedConfig },
  motion: { label: "Motion", config: motionConfig },
  waitlist: { label: "Waitlist", config: waitlistConfig },
  showcase: { label: "Showcase", config: showcaseConfig },
};
