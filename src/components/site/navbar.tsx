"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeSheet = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-[0_1px_12px_rgba(25,25,28,0.08)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.5)]"
          : "border-b border-border bg-background"
      )}
    >
      <nav className="container-tight flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive(link.href) &&
                    "text-foreground after:absolute after:inset-x-3.5 after:-bottom-px after:h-0.5 after:rounded-full after:bg-sits-pink"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            size="sm"
            className="group h-9 bg-foreground px-4 font-semibold text-background transition-colors hover:bg-sits-pink hover:text-white"
            render={<Link href="/contact" />}
          >
            Get a Quote
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            }
          />
          <SheetContent side="right" className="w-[290px] border-border bg-background p-0">
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <Logo />
              <ThemeToggle />
            </div>
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeSheet}
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    isActive(link.href) &&
                      "bg-muted text-foreground shadow-[inset_2px_0_0_0_var(--sits-pink)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                className="mt-4 bg-foreground font-semibold text-background transition-colors hover:bg-sits-pink hover:text-white"
                render={<Link href="/contact" onClick={closeSheet} />}
              >
                Get a Quote
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
