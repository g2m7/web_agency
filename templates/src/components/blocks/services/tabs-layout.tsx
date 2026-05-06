"use client";

import type { BlockProps } from "@/lib/block-types";
import { Section, SectionHeader, IconBox } from "@/components/layout";
import { ServiceIcon } from "@/components/icons";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TabsLayoutServices({ content, className }: BlockProps) {
  const { services, cta } = content;

  return (
    <Section background="white" className={className}>
      <SectionHeader
        badge="Services"
        title="Our Expertise"
        description="Explore each service in detail"
        align="center"
      />

      <Tabs defaultValue={services[0]?.name} className="mx-auto max-w-4xl">
        <TabsList className="mx-auto mb-8 flex w-full max-w-2xl flex-wrap justify-center">
          {services.map((service) => (
            <TabsTrigger key={service.name} value={service.name}>
              {service.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {services.map((service) => (
          <TabsContent
            key={service.name}
            value={service.name}
            className="flex flex-col items-center text-center"
          >
            <IconBox className="mb-6 h-16 w-16 [&_svg]:h-8 [&_svg]:w-8">
              <ServiceIcon name={service.icon} />
            </IconBox>

            <h3 className="mb-3 text-2xl font-bold tracking-tight">
              {service.name}
            </h3>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              {service.description}
            </p>

            <a
              href={cta.primary_action}
              className={cn(
                buttonVariants({ size: "lg" }),
                "shadow-md shadow-primary/10"
              )}
            >
              {cta.primary_text}
            </a>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
