import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TestimonialCard({
  quote,
  name,
  role,
  initials,
}: {
  quote: string;
  name: string;
  role: string;
  initials: string;
}) {
  return (
    <figure className="relative flex h-full flex-col rounded-2xl p-6 md:p-7 card-hover">
      <div className="mb-4 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="size-3.5 fill-[#f5a623] text-[#f5a623]"
          />
        ))}
      </div>
      <blockquote className="text-sm leading-relaxed text-foreground/85">
        {quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <Avatar className="size-10 border border-border">
          <AvatarFallback className="bg-sits-pink-soft text-xs font-semibold text-sits-pink">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="text-sm font-semibold text-foreground">{name}</div>
          <div className="text-xs text-muted-foreground">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
