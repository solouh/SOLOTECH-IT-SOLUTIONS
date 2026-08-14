import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/data/services";

const accentStyles = {
  cyan: {
    iconBox:
      "bg-[color-mix(in_oklab,#1487c9_12%,transparent)] text-[#1487c9] dark:text-[#5cb8f0]",
    link: "group-hover:text-[#1487c9] dark:group-hover:text-[#5cb8f0]",
  },
  violet: {
    iconBox:
      "bg-[color-mix(in_oklab,#7c6cf2_12%,transparent)] text-[#7c6cf2] dark:text-[#a99efb]",
    link: "group-hover:text-[#7c6cf2] dark:group-hover:text-[#a99efb]",
  },
  blue: {
    iconBox:
      "bg-[color-mix(in_oklab,#167df0_12%,transparent)] text-[#167df0] dark:text-[#6fb0f7]",
    link: "group-hover:text-[#167df0] dark:group-hover:text-[#6fb0f7]",
  },
  fuchsia: {
    iconBox:
      "bg-[color-mix(in_oklab,#8e4ec6_12%,transparent)] text-[#8e4ec6] dark:text-[#bd8de8]",
    link: "group-hover:text-[#8e4ec6] dark:group-hover:text-[#bd8de8]",
  },
};

export function ServiceCard({ service }: { service: Service }) {
  const accent = accentStyles[service.accent];
  const Icon = service.icon;

  return (
    <Link
      href={`/services#${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl p-6 md:p-7 card-hover"
    >
      <div
        className={cn(
          "mb-5 grid size-13 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105",
          accent.iconBox
        )}
      >
        <Icon className="size-6" strokeWidth={1.8} />
      </div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {service.tagline}
      </p>
      <span
        className={cn(
          "mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-muted-foreground transition-colors",
          accent.link
        )}
      >
        Learn more
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
