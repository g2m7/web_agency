import { buttonVariants } from "@/components/ui/button";
import { Phone } from "@/components/icons";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CTABanner() {
  const { cta, business } = getContent();

  return (
    <section className="py-24 bg-gradient-to-r from-primary to-primary/85">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
          {business.city}&apos;s Trusted Choice
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
          Join thousands of satisfied customers. Get the service you deserve — fast,
          professional, and affordable.
        </p>
        <div className="mt-10 flex flex-col gap-4 justify-center sm:flex-row">
          <a
            href={cta.primary_action}
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "gap-2 text-base h-12 px-8 shadow-lg"
            )}
          >
            <Phone className="h-4 w-4" />
            {cta.primary_text}
          </a>
          <a
            href={cta.secondary_action}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 text-base h-12 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            )}
          >
            {cta.secondary_text}
          </a>
        </div>
      </div>
    </section>
  );
}
