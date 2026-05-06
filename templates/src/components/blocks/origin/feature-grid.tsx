import type { BlockProps } from "@/lib/block-types";
import { Section, Container, SectionHeader, Grid } from "@/components/layout";
import { cn } from "@/lib/utils";
import { ShieldCheck } from "@/components/icons";
import { Globe, BarChart3, Users, Cpu, Zap, Clock, Layers } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance with sub-second load times across all devices.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description: "Bank-grade encryption and SOC 2 compliant infrastructure.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time dashboards with custom reports and data exports.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Multi-user workspaces with role-based access controls.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Globe,
    title: "Global CDN",
    description: "Content delivered from 200+ edge locations worldwide.",
    color: "bg-rose-50 text-rose-600",
  },
  {
    icon: Cpu,
    title: "API First",
    description: "RESTful API with comprehensive docs and SDK libraries.",
    color: "bg-cyan-50 text-cyan-600",
  },
];

export function FeatureGrid({ content, className }: BlockProps) {
  return (
    <Section background="white" className={className}>
      <Container>
        <SectionHeader
          badge="Features"
          title="Everything you need to scale"
          description="Powerful tools designed to streamline your workflow and boost productivity."
        />

        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 lg:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group px-8 py-8 transition-colors hover:bg-muted/40 first:rounded-t-xl sm:first:rounded-l-xl sm:first:rounded-tr-none last:rounded-b-xl sm:last:rounded-r-xl sm:last:rounded-bl-none"
              >
                <div
                  className={cn(
                    "mb-4 flex size-10 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
                    feature.color
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mb-1.5 text-sm font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
