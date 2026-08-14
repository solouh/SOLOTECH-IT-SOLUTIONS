import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { App } from "@/lib/data/apps";
import { appIcons } from "@/lib/data/app-icons";

export function AppCard({ app }: { app: App }) {
  const Icon = appIcons[app.icon];
  const href = app.appUrl || "#";
  const iconStyle = {
    "--app-soft": app.softColor,
    "--app-color": app.color,
  } as CSSProperties;

  const badge = app.status === "live"
    ? "bg-[#e7f7ee] text-[#1f8a55] dark:bg-[color-mix(in_oklab,#23b76f_18%,transparent)] dark:text-[#46c98d]"
    : app.status === "pending"
      ? "bg-[#fdf0e2] text-[#b4701a] dark:bg-[color-mix(in_oklab,#f08c23_18%,transparent)] dark:text-[#f5a94a]"
      : "bg-muted text-muted-foreground";

  const badgeLabel =
    app.status === "live"
      ? "Live"
      : app.status === "pending"
        ? "Pending"
        : "Coming soon";

  return (
    <Link
      href={href}
      target={app.appUrl ? "_blank" : undefined}
      rel={app.appUrl ? "noopener noreferrer" : undefined}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 card-hover"
      style={{ borderTop: `3px solid ${app.color}` }}
    >
      <div className="mb-5 flex items-start justify-between">
        <span
          style={iconStyle}
          className="grid size-13 place-items-center rounded-xl bg-(--app-soft) text-(--app-color) transition-transform duration-300 group-hover:scale-105 dark:bg-[color-mix(in_oklab,var(--app-color)_14%,transparent)]"
        >
          <Icon className="size-6" strokeWidth={1.8} />
        </span>
        {!app.appUrl && (
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badge}`}
          >
            {badgeLabel}
          </span>
        )}
      </div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-sits-pink">
        {app.name}
      </h3>
      <p
        className="mt-1 text-sm font-medium dark:opacity-90"
        style={{ color: app.color }}
      >
        {app.tagline}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {app.description}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-muted-foreground transition-colors group-hover:text-sits-pink">
        {app.appUrl ? "Open app" : "Notify me"}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
