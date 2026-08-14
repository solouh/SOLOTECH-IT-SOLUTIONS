import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Reveal } from "./reveal";

export function PageHeader({
  eyebrow,
  title,
  gradientWord,
  description,
  crumb,
}: {
  eyebrow: string;
  title: string;
  gradientWord?: string;
  description: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="pointer-events-none absolute -top-32 right-1/4 h-80 w-[36rem] rounded-full bg-sits-pink-soft blur-3xl" />
      <div className="pointer-events-none absolute -top-24 left-1/5 h-72 w-[30rem] rounded-full bg-muted blur-3xl" />

      <div className="container-tight relative pb-14 pt-32 md:pb-20 md:pt-40">
        <Reveal>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-sits-pink"
                >
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-muted-foreground/70" />
              <BreadcrumbItem>
                <span className="text-sits-pink">{crumb}</span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.3em] text-sits-pink">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {title}{" "}
            {gradientWord && <span className="text-gradient">{gradientWord}</span>}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
