import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ContactForm } from "@/components/site/contact-form";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { site } from "@/lib/data/site";

const contactCards = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    lines: [site.address.line1, site.address.line2, site.address.city],
    href: "https://maps.google.com",
    hrefLabel: "Get directions",
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [site.phone, site.mobile],
    href: `tel:${site.phone.replace(/[^+\d]/g, "")}`,
    hrefLabel: "Call now",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [site.email, "We reply within one business day."],
    href: `mailto:${site.email}`,
    hrefLabel: "Send an email",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Contact"
        title="Let's build something"
        gradientWord="together"
        description="Tell us about your project, problem or question — a real person reads every message, and we reply within one business day."
      />

      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          <Stagger className="mb-14 grid gap-6 md:grid-cols-3">
            {contactCards.map((card) => (
              <StaggerItem key={card.title} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 card-hover">
                  <span className="mb-5 grid size-12 place-items-center rounded-xl bg-sits-pink-soft text-sits-pink">
                    <card.icon className="size-5.5" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-heading font-semibold tracking-tight text-foreground">
                    {card.title}
                  </h3>
                  <div className="mt-2 space-y-0.5 text-sm text-muted-foreground">
                    {card.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      card.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-auto inline-flex pt-5 text-sm font-semibold text-sits-pink transition-colors hover:text-[#7c6cf2] dark:hover:text-[#a99efb]"
                  >
                    {card.hrefLabel} →
                  </a>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal>
              <div className="flex h-full flex-col">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  Frequently asked{" "}
                  <span className="text-gradient">before you ask</span>
                </h2>
                <ul className="mt-7 space-y-4">
                  {[
                    {
                      q: "How much does a consultation cost?",
                      a: "Nothing. Initial consultations and assessments are always free.",
                    },
                    {
                      q: "How fast will you respond?",
                      a: "Within one business day for inquiries, within the hour for support clients.",
                    },
                    {
                      q: "Do you serve businesses outside your city?",
                      a: "Yes — we work remotely nationwide and travel for larger engagements.",
                    },
                  ].map((item) => (
                    <li
                      key={item.q}
                      className="rounded-xl border border-border bg-muted p-5"
                    >
                      <p className="flex items-start gap-3 text-sm font-semibold text-foreground">
                        <MessageSquare className="mt-0.5 size-4 shrink-0 text-sits-pink" />
                        {item.q}
                      </p>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-8 overflow-hidden rounded-2xl border border-border bg-muted p-6">
                  <div className="relative flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-foreground">
                      <Clock className="size-5 text-background" />
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold tracking-tight text-foreground">
                        Office Hours
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {site.hours.map((h) => (
                          <li
                            key={h.days}
                            className="flex justify-between gap-6 text-sm"
                          >
                            <span className="text-muted-foreground">{h.days}</span>
                            <span className="text-right font-semibold text-foreground/90">
                              {h.time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-muted p-6 md:p-9">
                <div className="relative">
                  <h2 className="font-heading text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Send us a <span className="text-gradient">message</span>
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Fill out the form and our team will get back to you.
                  </p>
                  <div className="mt-7">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
