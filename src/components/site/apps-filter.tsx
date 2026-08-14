"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { appCategories, type App } from "@/lib/data/apps";
import { cn } from "@/lib/utils";
import { AppCard } from "./app-card";
import { Stagger, StaggerItem } from "./reveal";

export function AppsFilter({ apps }: { apps: App[] }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? apps : apps.filter((app) => app.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {appCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={cn(
              "relative rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              active === category
                ? "border-transparent text-background"
                : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground"
            )}
          >
            {active === category && (
              <motion.span
                layoutId="app-category-pill"
                className="absolute inset-0 rounded-full bg-foreground"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="popLayout">
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((app) => (
            <StaggerItem key={app.id} className="h-full">
              <motion.div layout className="h-full">
                <AppCard app={app} />
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </AnimatePresence>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-muted-foreground">
          No apps in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
