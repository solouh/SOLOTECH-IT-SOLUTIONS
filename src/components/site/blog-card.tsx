import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Post } from "@/lib/data/posts";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl card-hover"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-border bg-muted">
        <div className="absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <span className="absolute left-4 top-4 z-10">
          <Badge className="border-none bg-background text-[11px] font-semibold text-sits-pink shadow-sm">
            {post.category}
          </Badge>
        </span>
        <span className="relative z-10 px-6 text-center font-heading text-2xl font-bold tracking-tight text-foreground transition-transform duration-500 group-hover:scale-105">
          SITS<span className="text-sits-pink">.</span>Insights
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-sits-pink" />
            {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-sits-pink" />
            {post.readTime}
          </span>
        </div>
        <h3 className="mt-3 font-heading text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-sits-pink">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {post.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-muted-foreground transition-colors group-hover:text-sits-pink">
          Read article
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
