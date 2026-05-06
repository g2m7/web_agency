export interface DemoContent {
  business: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    hours: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta_text: string;
    cta_action: "phone" | "email" | "link";
  };
  services: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  testimonials: Array<{
    text: string;
    author: string;
    rating: number;
  }>;
  about: {
    headline: string;
    body: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  brand: {
    primary_color: string;
    accent_color: string;
    dark_color: string;
  };
  seo: {
    title: string;
    description: string;
  };
  cta: {
    primary_text: string;
    primary_action: string;
    secondary_text: string;
    secondary_action: string;
  };
  service_areas: string[];
}
