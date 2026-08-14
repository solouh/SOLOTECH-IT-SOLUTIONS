import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { CTABanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/site/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services } from "@/lib/data/services";
import { faqs } from "@/lib/data/company";
import { cn } from "@/lib/utils";

const accentText = {
  cyan: "text-[#1487c9] dark:text-[#5cb8f0]",
  violet: "text-[#7c6cf2] dark:text-[#a99efb]",
  blue: "text-[#167df0] dark:text-[#6fb0f7]",
  fuchsia: "text-[#8e4ec6] dark:text-[#bd8de8]",
};

const accentSoft = {
  cyan: "bg-[color-mix(in_oklab,#1487c9_12%,transparent)]",
  violet: "bg-[color-mix(in_oklab,#7c6cf2_12%,transparent)]",
  blue: "bg-[color-mix(in_oklab,#167df0_12%,transparent)]",
  fuchsia: "bg-[color-mix(in_oklab,#8e4ec6_12%,transparent)]",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        eyebrow="Our Services"
        title="Everything your business needs,"
        gradientWord="one partner"
        description="Six practices working together under one roof — so your website, software, network, cloud and security all pull in the same direction."
      />

      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative flex flex-col gap-20 lg:gap-28">
          {services.map((service, index) => {
            const Icon = service.icon;
            const reversed = index % 2 === 1;

            return (
              <article
                key={service.slug}
                id={service.slug}
                className="grid items-center gap-10 scroll-mt-28 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={cn(reversed && "lg:order-2", "relative")}>
                  <div className="relative overflow-hidden rounded-3xl border border-border bg-muted p-8 transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(25,25,28,0.08)] md:p-10">
                    <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
                    <div className="relative">
                      <div
                        className={cn(
                          "mb-7 grid size-16 place-items-center rounded-2xl border border-border bg-card shadow-sm",
                          accentText[service.accent]
                        )}
                      >
                        <Icon className="size-7" strokeWidth={1.7} />
                      </div>
                      <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                        {service.title}
                      </h2>
                      <p className={cn("mt-2 font-semibold", accentText[service.accent])}>
                        {service.tagline}
                      </p>
                      <ul className="mt-7 space-y-3">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 text-sm text-foreground/85"
                          >
                            <CheckCircle2
                              className={cn("size-4.5 shrink-0", accentText[service.accent])}
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="outline"
                        className="group mt-8 h-11 border-input bg-background font-semibold text-foreground transition-colors hover:border-foreground"
                        render={<Link href="/contact" />}
                      >
                        Request This Service
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className={cn(reversed && "lg:order-1")}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-sits-pink">
                    {String(index + 1).padStart(2, "0")} / 0{services.length}
                  </p>
                  <h3 className="mt-3 font-heading text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
                    Built for businesses like yours — delivered with
                    enterprise discipline.
                  </h3>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground md:text-lg">
                    {service.description}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-sits-pink-soft hover:text-sits-pink",
                          accentSoft[service.accent]
                        )}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-muted py-20 md:py-28">
        <div className="container-tight relative mx-auto max-w-3xl">
          <Reveal className="mb-10 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-sits-pink-soft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sits-pink">
              FAQ
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Questions we hear{" "}
              <span className="text-gradient">every week</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${i}`}
                  className="mb-3 overflow-hidden rounded-xl border border-border bg-card px-5 data-[state=open]:border-sits-pink/40 data-[state=open]:shadow-[0_8px_24px_rgba(25,25,28,0.06)]"
                >
                  <AccordionTrigger className="py-4 text-left font-heading text-[15px] font-semibold tracking-tight text-foreground hover:text-sits-pink [&>svg]:text-sits-pink">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CTABanner
        title="Not sure which service you need?"
        highlight="service"
        description="Tell us what's slowing your business down. Our architects will map the right solution — even if it's smaller than you think."
        primaryLabel="Talk to an Expert"
      />
    </>
  );
}
