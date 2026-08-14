import Link from "next/link";
import { ArrowRight, CheckCircle2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/site/hero";
import { TechMarquee } from "@/components/site/tech-marquee";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { AppCard } from "@/components/site/app-card";
import { BlogCard } from "@/components/site/blog-card";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { CTABanner } from "@/components/site/cta-banner";
import { Counter } from "@/components/site/counter";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { services } from "@/lib/data/services";
import { apps } from "@/lib/data/apps";
import { posts } from "@/lib/data/posts";
import { testimonials, processSteps } from "@/lib/data/company";
import { stats } from "@/lib/data/site";

export default function HomePage() {
  const featuredApps = apps.filter((app) => app.featured);
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <Hero />

      <TechMarquee />

      {/* Stats */}
      <section className="border-b border-border bg-muted">
        <div className="container-tight">
          <Stagger className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
            {stats.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="flex flex-col items-center gap-2 px-4 py-10 text-center"
              >
                <span className="font-heading text-4xl font-bold tracking-tight text-gradient md:text-5xl">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <SectionHeading
            eyebrow="What We Do"
            title="Full-stack IT, engineered for"
            gradientWord="your success"
            description="Six core practices, one accountable partner. Whatever your technology challenge, SOLOTECH has the team, tools and track record to solve it."
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <div className="h-full">
                  <ServiceCard service={service} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15} className="mt-12 text-center">
            <Button
              variant="outline"
              className="group h-11 border-input bg-background px-7 font-semibold text-foreground transition-colors hover:border-foreground"
              render={<Link href="/services" />}
            >
              View All Services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden border-y border-border bg-muted py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="container-tight relative">
          <SectionHeading
            eyebrow="How We Work"
            title="From first call to full support in"
            gradientWord="four steps"
            description="A proven process that keeps projects on time, on budget and free of surprises."
          />
          <Stagger className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-border lg:block" />
            {processSteps.map((step) => (
              <StaggerItem key={step.step} className="relative">
                <div className="group flex flex-col">
                  <div className="relative z-10 mb-5 grid size-16 place-items-center rounded-2xl border border-border bg-background font-heading text-xl font-bold shadow-sm">
                    <span className="text-sits-pink">{step.step}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-sits-pink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Featured apps */}
      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <SectionHeading
            eyebrow="SITS SaaS Apps"
            title="Apps your team will"
            gradientWord="actually love"
            description="Our growing suite of SaaS applications — support, inventory, monitoring, backups and more. Each one is built in-house and backed by SITS support."
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredApps.map((app) => (
              <StaggerItem key={app.id} className="h-full">
                <div className="h-full">
                  <AppCard app={app} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15} className="mt-12 text-center">
            <Button
              className="group h-11 bg-foreground px-7 font-semibold text-background transition-colors hover:bg-sits-pink"
              render={<Link href="/products" />}
            >
              <Rocket className="size-4" />
              See All Apps
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden border-y border-border bg-muted py-20 md:py-28">
        <div className="container-tight relative">
          <SectionHeading
            eyebrow="Client Stories"
            title="Trusted by businesses that"
            gradientWord="never settle"
            description="Don't take our word for it — here's what happens when technology stops being the problem."
          />
          <Stagger className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <StaggerItem key={t.name} className="h-full">
                <div className="h-full">
                  <TestimonialCard {...t} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Blog highlights */}
      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <SectionHeading
            eyebrow="SITS Insights"
            title="Ideas that keep you"
            gradientWord="ahead of the curve"
            description="Practical guides on IT strategy, security and tech trends — written by the people who build and run systems every day."
          />
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <div className="h-full">
                  <BlogCard post={post} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15} className="mt-12 text-center">
            <Button
              variant="outline"
              className="group h-11 border-input bg-background px-7 font-semibold text-foreground transition-colors hover:border-foreground"
              render={<Link href="/blog" />}
            >
              Read the Blog
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Why SITS strip */}
      <section className="relative overflow-hidden border-t border-border bg-muted">
        <div className="container-tight">
          <Stagger className="grid gap-8 py-16 md:grid-cols-3 md:py-20">
            {[
              {
                title: "Certified Experts",
                text: "Every engineer on your project is certified in their stack — from Cisco to AWS to Microsoft.",
              },
              {
                title: "Transparent Pricing",
                text: "Fixed quotes and honest timelines. You'll never see a surprise line item from SITS.",
              },
              {
                title: "Always On Support",
                text: "Helpdesk, monitoring and emergency response — 24/7/365, holidays included.",
              },
            ].map((item) => (
              <StaggerItem key={item.title} className="flex items-start gap-4">
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-sits-pink-soft">
                  <CheckCircle2 className="size-4 text-sits-pink" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
