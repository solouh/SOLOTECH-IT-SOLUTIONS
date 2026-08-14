import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  gradientWord,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  gradientWord?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 flex flex-col gap-4 md:mb-16",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sits-pink-soft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sits-pink">
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-3xl text-balance font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}{" "}
        {gradientWord && (
          <span className="text-gradient">{gradientWord}</span>
        )}
      </h2>
      {description && (
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
