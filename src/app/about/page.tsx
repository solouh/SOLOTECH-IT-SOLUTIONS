import { Compass, Eye, Target } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { CTABanner } from "@/components/site/cta-banner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { team, timeline, values } from "@/lib/data/company";
import { stats } from "@/lib/data/site";
import { Counter } from "@/components/site/counter";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        eyebrow="About Us"
        title="The team behind"
        gradientWord="SITS"
        description="SOLOTECH Information Technology Solutions started as three engineers and a workshop. Today we're a full-stack IT company trusted by hundreds of businesses — same obsession with doing things right."
      />

      {/* Story + mission/vision */}
      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-sits-pink">
                  Our Story
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                  From a workshop of three to a team of{" "}
                  <span className="text-gradient">fifty-plus</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 space-y-5 text-pretty leading-[1.85] text-muted-foreground md:text-lg">
                  <p>
                    SOLOTECH Information Technology Solutions was founded in
                    2013 with a simple belief: businesses shouldn&apos;t have
                    to fight their technology. What began as computer repairs
                    and small office networks grew — one honest project at a
                    time — into managed IT contracts, then custom software,
                    then a full cybersecurity practice.
                  </p>
                  <p>
                    Today SITS serves enterprises, growing companies and
                    family businesses across the country. But the founding
                    rule never changed: we only ship work we&apos;re proud to
                    put our name on.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl p-4 text-center card-hover"
                    >
                      <div className="font-heading text-2xl font-bold text-sits-pink">
                        <Counter
                          value={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals ?? 0}
                        />
                      </div>
                      <div className="mt-1 text-[11px] leading-tight text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Stagger className="flex flex-col gap-6">
              <StaggerItem>
                <div className="relative overflow-hidden rounded-2xl border border-border bg-muted p-7 md:p-8">
                  <div className="relative flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sits-pink">
                      <Target className="size-5.5 text-white" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                        Our Mission
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        To make world-class technology accessible to every
                        business — delivered with honesty, craftsmanship and
                        care.
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="relative overflow-hidden rounded-2xl border border-border bg-muted p-7 md:p-8">
                  <div className="relative flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#7c6cf2]">
                      <Eye className="size-5.5 text-white" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                        Our Vision
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        A future where technology is never the thing holding a
                        business back — and SITS is the partner that keeps it
                        that way.
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="relative overflow-hidden rounded-2xl border border-border bg-muted p-7 md:p-8">
                  <div className="relative flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#167df0]">
                      <Compass className="size-5.5 text-white" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                        What Guides Us
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        Reliability first, radical transparency, craftsmanship,
                        and true partnership — the values behind every ticket,
                        commit and cable we run.
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden border-y border-border bg-muted py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="container-tight relative">
          <Reveal className="mb-12 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-sits-pink-soft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sits-pink">
              Core Values
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              What we{" "}
              <span className="text-gradient">refuse to compromise</span>
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <StaggerItem key={value.title} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl p-6 card-hover">
                  <span className="font-heading text-4xl font-bold text-foreground/10 transition-colors group-hover:text-sits-pink/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-sits-pink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <Reveal className="mb-14 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-sits-pink-soft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sits-pink">
              Milestones
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              The journey so <span className="text-gradient">far</span>
            </h2>
          </Reveal>
          <div className="relative mx-auto max-w-3xl">
            <div className="pointer-events-none absolute bottom-0 left-[19px] top-0 w-px bg-border" />
            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.06}>
                  <div className="relative flex gap-6 pl-0">
                    <span className="relative z-10 mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card shadow-sm">
                      <span className="size-2.5 rounded-full bg-sits-pink" />
                    </span>
                    <div className="rounded-2xl p-5 card-hover">
                      <span className="font-heading text-sm font-bold text-sits-pink">
                        {item.year}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative overflow-hidden border-t border-border bg-muted py-20 md:py-28">
        <div className="container-tight relative">
          <Reveal className="mb-12 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-sits-pink-soft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sits-pink">
              Leadership
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              People who <span className="text-gradient">own the outcome</span>
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl p-6 text-center card-hover">
                  <Avatar className="relative mx-auto size-20 border-2 border-sits-pink-soft">
                    <AvatarFallback className="bg-sits-pink-soft font-heading text-xl font-bold text-sits-pink">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-5 font-heading font-semibold tracking-tight text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-sits-pink">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner
        title="Let's write the next chapter together"
        highlight="together"
        description="Whether you need a quick fix or a full digital transformation, SITS is ready when you are."
      />
    </>
  );
}
