import type { BlockDef, BlockRegistry } from "@/lib/block-types";

import { DarkGradientHero } from "@/components/blocks/hero/dark-gradient";
import { LightMinimalHero } from "@/components/blocks/hero/light-minimal";
import { SplitImageHero } from "@/components/blocks/hero/split-image";
import { VideoHero } from "@/components/blocks/hero/video-hero";

import { SimpleStickyNav } from "@/components/blocks/nav/simple-sticky";
import { TransparentOverlayNav } from "@/components/blocks/nav/transparent-overlay";
import { CenteredNav } from "@/components/blocks/nav/centered";
import { SidebarDrawerNav } from "@/components/blocks/nav/sidebar-drawer";

import { IconGridServices } from "@/components/blocks/services/icon-grid";
import { CardGridServices } from "@/components/blocks/services/card-grid";
import { ListDetailedServices } from "@/components/blocks/services/list-detailed";
import { TabsLayoutServices } from "@/components/blocks/services/tabs-layout";

import { CardGridTestimonials } from "@/components/blocks/testimonials/card-grid";
import { MarqueeScrollTestimonials } from "@/components/blocks/testimonials/marquee-scroll";
import { SingleFeatureTestimonials } from "@/components/blocks/testimonials/single-feature";
import { MasonryWallTestimonials } from "@/components/blocks/testimonials/masonry-wall";

import { GradientBannerCTA } from "@/components/blocks/cta/gradient-banner";
import { LightBoxCTA } from "@/components/blocks/cta/light-box";
import { SplitCTA } from "@/components/blocks/cta/split-cta";
import { StickyBarCTA } from "@/components/blocks/cta/sticky-bar";

import { SplitStatsAbout } from "@/components/blocks/about/split-stats";
import { TimelineAbout } from "@/components/blocks/about/timeline";
import { TeamGridAbout } from "@/components/blocks/about/team-grid";

import { CardsContact } from "@/components/blocks/contact/cards";
import { FormEmbeddedContact } from "@/components/blocks/contact/form-embedded";
import { MapSplitContact } from "@/components/blocks/contact/map-split";

import { AccordionFAQ } from "@/components/blocks/faq/accordion";
import { GridExpandFAQ } from "@/components/blocks/faq/grid-expand";
import { SideNavFAQ } from "@/components/blocks/faq/side-nav";

import { MultiColumnFooter } from "@/components/blocks/footer/multi-column";
import { MinimalFooter } from "@/components/blocks/footer/minimal";
import { CompactFooter } from "@/components/blocks/footer/compact";

import { LogoCloud } from "@/components/blocks/utility/logo-cloud";
import { StatsBar } from "@/components/blocks/utility/stats-bar";
import { ProcessSteps } from "@/components/blocks/utility/process-steps";
import { PricingTable } from "@/components/blocks/utility/pricing-table";
import { Gallery } from "@/components/blocks/utility/gallery";
import { TeamCards } from "@/components/blocks/utility/team-cards";
import { BeforeAfter } from "@/components/blocks/utility/before-after";

import { MagicHero } from "@/components/blocks/animated/magic-hero";
import { AnimatedStatsBar } from "@/components/blocks/animated/animated-stats-bar";
import { BeamCardServices } from "@/components/blocks/animated/beam-card-services";
import { ShimmerCTABanner } from "@/components/blocks/animated/shimmer-cta-banner";
import { BentoServices } from "@/components/blocks/animated/bento-services";
import { FadeTestimonials } from "@/components/blocks/animated/fade-testimonials";
import { TickerStatsAbout } from "@/components/blocks/animated/ticker-stats-about";
import { ShinePricingTable } from "@/components/blocks/animated/shine-pricing-table";
import { MeteorHero } from "@/components/blocks/animated/meteor-hero";
import { RetroProcessSteps } from "@/components/blocks/animated/retro-process-steps";

import { AppNavbar } from "@/components/blocks/origin/app-navbar";
import { FeatureGrid } from "@/components/blocks/origin/feature-grid";
import { StatCards } from "@/components/blocks/origin/stat-cards";
import { TimelineNav } from "@/components/blocks/origin/timeline-nav";
import { ComparisonTable } from "@/components/blocks/origin/comparison-table";
import { ContactFormAdvanced } from "@/components/blocks/origin/contact-form-advanced";
import { IntegrationLogos } from "@/components/blocks/origin/integration-logos";
import { FAQTwoColumn } from "@/components/blocks/origin/faq-two-column";

import { GlowServiceCards } from "@/components/blocks/kokonut/glow-service-cards";
import { InteractiveTestimonials } from "@/components/blocks/kokonut/interactive-testimonials";
import { AnimatedHero } from "@/components/blocks/kokonut/animated-hero";
import { FloatingCTA } from "@/components/blocks/kokonut/floating-cta";
import { AnimatedContact } from "@/components/blocks/kokonut/animated-contact";

import { WaitlistHero } from "@/components/blocks/mvpblocks/waitlist-hero";
import { ScrollRevealServices } from "@/components/blocks/mvpblocks/scroll-reveal-services";
import { AnimatedPricing } from "@/components/blocks/mvpblocks/animated-pricing";
import { FeatureShowcase } from "@/components/blocks/mvpblocks/feature-showcase";
import { TrustTestimonials } from "@/components/blocks/mvpblocks/trust-testimonials";
import { GradientFooter } from "@/components/blocks/mvpblocks/gradient-footer";

import { CarouselTestimonials } from "@/components/blocks/skipper/carousel-testimonials";
import { StackedCards } from "@/components/blocks/skipper/stacked-cards";
import { SlideHero } from "@/components/blocks/skipper/slide-hero";
import { MorphingCTA } from "@/components/blocks/skipper/morphing-cta";

export const allBlocks: BlockDef[] = [
  { id: "hero.dark-gradient", category: "hero", label: "Dark Gradient", description: "Dark gradient with grid pattern, orbs, trust badge, stats", component: DarkGradientHero },
  { id: "hero.light-minimal", category: "hero", label: "Light Minimal", description: "Clean light background, centered, minimal", component: LightMinimalHero },
  { id: "hero.split-image", category: "hero", label: "Split Image", description: "Two-column split with content and image", component: SplitImageHero },
  { id: "hero.video", category: "hero", label: "Video Hero", description: "Video-style background with text overlay", component: VideoHero },
  { id: "hero.magic", category: "hero", label: "Magic Hero", description: "Animated grid, sparkles text, shimmer button, blur-fade entrance", component: MagicHero },
  { id: "hero.meteor", category: "hero", label: "Meteor Hero", description: "Shooting stars background, dramatic dark hero", component: MeteorHero },
  { id: "hero.animated", category: "hero", label: "Animated Hero", description: "Staggered framer-motion entrance, dark gradient", component: AnimatedHero },
  { id: "hero.waitlist", category: "hero", label: "Waitlist Hero", description: "Gradient text, email input, social proof", component: WaitlistHero },
  { id: "hero.slide", category: "hero", label: "Slide Hero", description: "Background slides in, content fades, dramatic entrance", component: SlideHero },

  { id: "nav.simple-sticky", category: "nav", label: "Simple Sticky", description: "Classic sticky navbar with scroll effect", component: SimpleStickyNav },
  { id: "nav.transparent-overlay", category: "nav", label: "Transparent Overlay", description: "Transparent navbar, transitions on scroll", component: TransparentOverlayNav },
  { id: "nav.centered", category: "nav", label: "Centered", description: "Centered logo and nav links", component: CenteredNav },
  { id: "nav.sidebar-drawer", category: "nav", label: "Sidebar Drawer", description: "Minimal bar with full sidebar menu", component: SidebarDrawerNav },
  { id: "nav.app", category: "nav", label: "App Navbar", description: "Modern app-style with pill nav and avatar", component: AppNavbar },

  { id: "services.icon-grid", category: "services", label: "Icon Grid", description: "3-column grid with icon cards", component: IconGridServices },
  { id: "services.card-grid", category: "services", label: "Card Grid", description: "Visual card grid with colored borders", component: CardGridServices },
  { id: "services.list-detailed", category: "services", label: "List Detailed", description: "Expandable list rows", component: ListDetailedServices },
  { id: "services.tabs", category: "services", label: "Tabs Layout", description: "Tab-based service display", component: TabsLayoutServices },
  { id: "services.beam-cards", category: "services", label: "Beam Cards", description: "Cards with animated border beam glow", component: BeamCardServices },
  { id: "services.bento", category: "services", label: "Bento Grid", description: "Bento-style varied grid layout", component: BentoServices },
  { id: "services.glow-cards", category: "services", label: "Glow Cards", description: "Hover scale + glow shadow, framer-motion", component: GlowServiceCards },
  { id: "services.scroll-reveal", category: "services", label: "Scroll Reveal", description: "Alternating slide-in from sides on scroll", component: ScrollRevealServices },
  { id: "services.feature-grid", category: "services", label: "Feature Grid", description: "2x3 grid, card-less with separators", component: FeatureGrid },
  { id: "services.comparison", category: "services", label: "Comparison Table", description: "Feature comparison table by tier", component: ComparisonTable },
  { id: "services.integrations", category: "services", label: "Integration Logos", description: "Trusted tools grid with card placeholders", component: IntegrationLogos },
  { id: "services.stacked", category: "services", label: "Stacked Cards", description: "3D stacked deck with click-to-cycle", component: StackedCards },

  { id: "testimonials.card-grid", category: "testimonials", label: "Card Grid", description: "3-column cards with ratings", component: CardGridTestimonials },
  { id: "testimonials.marquee", category: "testimonials", label: "Marquee Scroll", description: "Infinite scrolling carousel", component: MarqueeScrollTestimonials },
  { id: "testimonials.single-feature", category: "testimonials", label: "Single Feature", description: "Featured testimonial with supporting reviews", component: SingleFeatureTestimonials },
  { id: "testimonials.masonry", category: "testimonials", label: "Masonry Wall", description: "CSS columns masonry", component: MasonryWallTestimonials },
  { id: "testimonials.fade", category: "testimonials", label: "Fade In", description: "Blur-fade staggered entrance cards", component: FadeTestimonials },
  { id: "testimonials.interactive", category: "testimonials", label: "Interactive Tilt", description: "3D tilt effect on hover, framer-motion", component: InteractiveTestimonials },
  { id: "testimonials.trust", category: "testimonials", label: "Trust Scroll", description: "Two-row infinite marquee, pause on hover", component: TrustTestimonials },
  { id: "testimonials.carousel", category: "testimonials", label: "Carousel", description: "Auto-advancing slide carousel with arrows", component: CarouselTestimonials },

  { id: "cta.gradient-banner", category: "cta", label: "Gradient Banner", description: "Full-width gradient CTA", component: GradientBannerCTA },
  { id: "cta.light-box", category: "cta", label: "Light Box", description: "Card-style CTA with shadow", component: LightBoxCTA },
  { id: "cta.split", category: "cta", label: "Split CTA", description: "Split layout with gradient card", component: SplitCTA },
  { id: "cta.sticky-bar", category: "cta", label: "Sticky Bar", description: "Fixed bottom CTA bar", component: StickyBarCTA },
  { id: "cta.shimmer", category: "cta", label: "Shimmer CTA", description: "Shimmer button with dark gradient bg", component: ShimmerCTABanner },
  { id: "cta.floating", category: "cta", label: "Floating CTA", description: "Gently oscillating card with spring animation", component: FloatingCTA },
  { id: "cta.morphing", category: "cta", label: "Morphing CTA", description: "Button morphs on hover, shimmer headline", component: MorphingCTA },

  { id: "about.split-stats", category: "about", label: "Split Stats", description: "Split layout with stats and gradient card", component: SplitStatsAbout },
  { id: "about.timeline", category: "about", label: "Timeline", description: "Vertical timeline with milestones", component: TimelineAbout },
  { id: "about.team-grid", category: "about", label: "Team Grid", description: "About section with team cards", component: TeamGridAbout },
  { id: "about.ticker-stats", category: "about", label: "Ticker Stats", description: "NumberTicker animated counting stats", component: TickerStatsAbout },
  { id: "about.stat-cards", category: "about", label: "Stat Cards", description: "Dashboard-style stat cards with mini charts", component: StatCards },
  { id: "about.timeline-nav", category: "about", label: "Timeline Nav", description: "Vertical milestone timeline with year badges", component: TimelineNav },

  { id: "contact.cards", category: "contact", label: "Cards", description: "Interactive hover cards", component: CardsContact },
  { id: "contact.form-embedded", category: "contact", label: "Form Embedded", description: "Contact form alongside info", component: FormEmbeddedContact },
  { id: "contact.map-split", category: "contact", label: "Map Split", description: "Map placeholder with details", component: MapSplitContact },
  { id: "contact.form-advanced", category: "contact", label: "Advanced Form", description: "Full form with service dropdown, detailed info", component: ContactFormAdvanced },
  { id: "contact.animated", category: "contact", label: "Animated", description: "Staggered entrance, slide-in cards", component: AnimatedContact },

  { id: "faq.accordion", category: "faq", label: "Accordion", description: "Classic expandable accordion", component: AccordionFAQ },
  { id: "faq.grid-expand", category: "faq", label: "Grid Expand", description: "2-column expandable cards", component: GridExpandFAQ },
  { id: "faq.side-nav", category: "faq", label: "Side Nav", description: "Side nav with Q&A panel", component: SideNavFAQ },
  { id: "faq.two-column", category: "faq", label: "Two Column", description: "Category tabs + expandable FAQ items", component: FAQTwoColumn },

  { id: "footer.multi-column", category: "footer", label: "Multi Column", description: "Full 4-column footer", component: MultiColumnFooter },
  { id: "footer.minimal", category: "footer", label: "Minimal", description: "Clean centered footer", component: MinimalFooter },
  { id: "footer.compact", category: "footer", label: "Compact", description: "Single-line condensed", component: CompactFooter },
  { id: "footer.gradient", category: "footer", label: "Gradient Footer", description: "Rainbow gradient border, modern layout", component: GradientFooter },

  { id: "utility.logo-cloud", category: "utility", label: "Logo Cloud", description: "Trusted-by logo row", component: LogoCloud },
  { id: "utility.stats-bar", category: "utility", label: "Stats Bar", description: "Horizontal stats bar", component: StatsBar },
  { id: "utility.process-steps", category: "utility", label: "Process Steps", description: "3-step process", component: ProcessSteps },
  { id: "utility.pricing-table", category: "utility", label: "Pricing Table", description: "3-tier pricing", component: PricingTable },
  { id: "utility.gallery", category: "utility", label: "Gallery", description: "Image gallery grid", component: Gallery },
  { id: "utility.team-cards", category: "utility", label: "Team Cards", description: "Team member cards", component: TeamCards },
  { id: "utility.before-after", category: "utility", label: "Before / After", description: "Side-by-side comparison", component: BeforeAfter },
  { id: "utility.animated-stats", category: "utility", label: "Animated Stats", description: "NumberTicker counting stats with blur-fade", component: AnimatedStatsBar },
  { id: "utility.shine-pricing", category: "utility", label: "Shine Pricing", description: "ShineBorder animated pricing cards", component: ShinePricingTable },
  { id: "utility.retro-steps", category: "utility", label: "Retro Steps", description: "Process steps on retro grid background", component: RetroProcessSteps },
  { id: "utility.stat-cards", category: "utility", label: "Stat Cards", description: "Dashboard stat cards with mini charts", component: StatCards },
  { id: "utility.feature-showcase", category: "utility", label: "Feature Showcase", description: "Alternating feature highlights with visuals", component: FeatureShowcase },
];

export const registry: BlockRegistry = new Map(
  allBlocks.map((b) => [b.id, b])
);

export function getBlocksByCategory(category: string): BlockDef[] {
  return allBlocks.filter((b) => b.category === category);
}

export function getBlock(id: string): BlockDef | undefined {
  return registry.get(id);
}

export const categories = [
  { id: "hero", label: "Heroes", count: 9 },
  { id: "nav", label: "Navigation", count: 5 },
  { id: "services", label: "Services", count: 12 },
  { id: "testimonials", label: "Testimonials", count: 8 },
  { id: "cta", label: "CTA", count: 7 },
  { id: "about", label: "About", count: 6 },
  { id: "contact", label: "Contact", count: 5 },
  { id: "faq", label: "FAQ", count: 4 },
  { id: "footer", label: "Footer", count: 4 },
  { id: "utility", label: "Utility", count: 12 },
] as const;

export const totalBlocks = allBlocks.length;
