import { BadgeCheck, Boxes, Headset, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { CTABanner } from "@/components/site/cta-banner";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { AppsFilter } from "@/components/site/apps-filter";
import { apps, inventoryBaseUrl } from "@/lib/data/apps";

const perks = [
  {
    icon: BadgeCheck,
    title: "Built in-house",
    text: "Every SITS app is designed, built and supported by our own engineers — no resellers, no lock-in.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    text: "Encryption, SSO and audit trails come standard. Your data stays yours, always.",
  },
  {
    icon: Headset,
    title: "Human support",
    text: "Stuck? Call us. Every SITS app includes real human support from the team that built it.",
  },
  {
    icon: Boxes,
    title: "Plays well together",
    text: "All SITS apps integrate with each other and your existing stack through open APIs.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumb="Products"
        eyebrow="SITS SaaS Apps"
        title="Apps built to run"
        gradientWord="your business"
        description="One suite for support, inventory, monitoring, backups, billing and more — designed in-house, hosted in the cloud, backed by our engineers."
      />

      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <Reveal className="mb-12">
            <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-border bg-muted px-6 py-8 text-center md:flex-row md:justify-between md:px-10 md:text-left">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-foreground">
                  <Boxes className="size-5.5 text-background" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground md:text-xl">
                    Looking for hardware too?
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Our inventory store carries workstations, servers and
                    networking gear — everything ships with SITS support.
                  </p>
                </div>
              </div>
              <a
                href={inventoryBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-sits-pink"
              >
                Visit Inventory Store
              </a>
            </div>
          </Reveal>

          <AppsFilter apps={apps} />

          <Stagger className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk) => (
              <StaggerItem key={perk.title} className="h-full">
                <div className="group flex h-full flex-col items-center rounded-2xl p-6 text-center card-hover">
                  <span className="mb-4 grid size-12 place-items-center rounded-xl bg-sits-pink-soft text-sits-pink">
                    <perk.icon className="size-5.5" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-heading text-sm font-semibold tracking-tight text-foreground">
                    {perk.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {perk.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner
        title="Need a custom app for your business?"
        highlight="custom app"
        description="If our suite doesn't cover it, we'll build it — SOLOTECH's software team ships custom business systems every month."
        primaryLabel="Request a Build"
      />
    </>
  );
}
