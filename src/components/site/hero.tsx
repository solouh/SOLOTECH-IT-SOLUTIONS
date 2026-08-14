"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apps } from "@/lib/data/apps";
import { appIcons } from "@/lib/data/app-icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 + i * 0.1, ease },
  }),
};

const featuredApps = apps.filter((app) => app.featured);

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pb-16 pt-32 md:pb-20 md:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)] dark:opacity-25" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-sits-pink-soft blur-3xl" />

      <div className="container-tight relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground shadow-sm">
              <span className="size-2 rounded-full bg-sits-pink" />
              SOLOTECH Information Technology Solutions
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-7 text-balance font-heading text-[2.6rem] font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl"
          >
            The tools your business{" "}
            <span className="text-gradient">runs on</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            SOLOTECH Information Technology Solutions (SITS) builds the SaaS
            apps, websites, networks and support your business needs to scale —
            one partner, end to end.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="group h-12 w-full bg-foreground px-8 font-semibold text-background transition-colors hover:bg-sits-pink hover:text-white sm:w-auto"
              render={<Link href="/contact" />}
            >
              Get a Free Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 w-full border-input bg-background px-8 font-semibold text-foreground transition-colors hover:border-foreground sm:w-auto"
              render={<Link href="/products" />}
            >
              Explore Our Apps
            </Button>
          </motion.div>
        </div>

        {/* App ecosystem grid — JetBrains tools style */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="mx-auto mt-16 max-w-5xl md:mt-20"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredApps.map((app) => {
              const Icon = appIcons[app.icon];
              const href = app.appUrl || "/products";
              return (
                <Link
                  key={app.id}
                  href={href}
                  target={app.appUrl ? "_blank" : undefined}
                  rel={app.appUrl ? "noopener noreferrer" : undefined}
                  className="group relative overflow-hidden rounded-2xl p-5 card-hover"
                >
                  <span
                    style={
                      {
                        "--app-soft": app.softColor,
                        "--app-color": app.color,
                      } as CSSProperties
                    }
                    className="grid size-11 place-items-center rounded-xl bg-(--app-soft) text-(--app-color) transition-transform duration-300 group-hover:scale-105 dark:bg-[color-mix(in_oklab,var(--app-color)_14%,transparent)]"
                  >
                    <Icon className="size-5.5" strokeWidth={1.9} />
                  </span>
                  <div className="mt-4 flex items-center gap-2">
                    <h3 className="font-heading text-[15px] font-semibold tracking-tight text-foreground">
                      {app.name}
                    </h3>
                    {app.status === "live" && (
                      <span className="rounded-full bg-[#e7f7ee] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#1f8a55] dark:bg-[color-mix(in_oklab,#23b76f_18%,transparent)] dark:text-[#46c98d]">
                        Live
                      </span>
                    )}
                    {app.status === "pending" && (
                      <span className="rounded-full bg-[#fdf0e2] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#b4701a] dark:bg-[color-mix(in_oklab,#f08c23_18%,transparent)] dark:text-[#f5a94a]">
                        Pending
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {app.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-sits-pink">
                    {app.appUrl ? "Open app" : "Learn more"}
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-6 text-center text-sm text-muted-foreground"
          >
            Plus web, software, networking, cloud and security services —{" "}
            <Link
              href="/products"
              className="font-semibold text-sits-pink hover:underline"
            >
              see all apps
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
