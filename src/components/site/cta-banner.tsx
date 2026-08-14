import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";

export function CTABanner({
  title = "Ready to transform your business with technology?",
  highlight = "technology",
  description = "Tell us where your business is headed — we'll map the technology that gets you there. Free initial consultation, zero pressure.",
  primaryHref = "/contact",
  primaryLabel = "Get a Free Consultation",
}: {
  title?: string;
  highlight?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="section-pad relative overflow-hidden bg-muted">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:opacity-15" />
      <div className="container-tight relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#19191c] px-6 py-14 text-center md:px-16 md:py-20 dark:bg-[#232427]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sits-pink to-transparent" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-sits-pink/20 blur-3xl" />

            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.6rem] md:leading-[1.15]">
                {title.split(highlight)[0]}
                <span className="bg-gradient-to-r from-[#ff5c93] to-[#b58cff] bg-clip-text text-transparent">
                  {highlight}
                </span>
                {title.split(highlight)[1] ?? ""}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-white/60 md:text-lg">
                {description}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="group h-12 bg-white px-8 font-semibold text-[#19191c] transition-colors hover:bg-sits-pink hover:text-white"
                  render={<Link href={primaryHref} />}
                >
                  {primaryLabel}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/25 bg-transparent px-8 text-white transition-colors hover:border-white hover:bg-white/10"
                  render={<Link href="/services" />}
                >
                  Explore Services
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
