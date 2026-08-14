import Link from "next/link";
import { Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showText = true,
  light = false,
}: {
  className?: string;
  showText?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="SITS — SOLOTECH Information Technology Solutions home"
    >
      <span className="relative grid size-9 shrink-0 place-items-center rounded-lg bg-sits-pink transition-colors duration-300 group-hover:bg-sits-pink/85">
        <Hexagon className="size-5 text-white" strokeWidth={2.5} />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-lg font-bold tracking-[0.18em]",
              light ? "text-white" : "text-foreground"
            )}
          >
            SITS
          </span>
          <span
            className={cn(
              "mt-1 text-[9px] font-medium uppercase tracking-[0.22em]",
              light ? "text-white/60" : "text-muted-foreground"
            )}
          >
            Solotech IT Solutions
          </span>
        </span>
      )}
    </Link>
  );
}
