import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/page-header";
import { BlogCard } from "@/components/site/blog-card";
import { CTABanner } from "@/components/site/cta-banner";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { posts } from "@/lib/data/posts";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader
        crumb="Blog"
        eyebrow="SITS Insights"
        title="Straight talk on tech,"
        gradientWord="for business people"
        description="No jargon dumps. Just practical, honest guides from the engineers who build and run business technology every day."
      />

      <section className="section-pad relative overflow-hidden bg-background">
        <div className="container-tight relative">
          {/* Featured post */}
          <Reveal className="mb-14">
            <Link
              href={`/blog/${featured.slug}`}
              className="card-hover group relative grid overflow-hidden rounded-3xl md:grid-cols-2"
            >
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden border-b border-border bg-muted md:border-b-0 md:border-r">
                <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                <span className="absolute left-5 top-5">
                  <Badge className="border-none bg-foreground text-[11px] font-bold text-background">
                    Featured
                  </Badge>
                </span>
                <span className="relative z-10 px-8 text-center font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                  SITS<span className="text-sits-pink">.</span>
                  <span className="block text-sm font-semibold uppercase tracking-[0.35em] text-muted-foreground">
                    Insights
                  </span>
                </span>
              </div>
              <div className="flex flex-col bg-card p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <Badge className="border-none bg-sits-pink-soft text-[11px] font-semibold text-sits-pink">
                    {featured.category}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-3.5 text-sits-pink" />
                    {formatDate(featured.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5 text-sits-pink" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-2xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-sits-pink md:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-sits-pink-soft text-xs font-semibold text-sits-pink">
                    {featured.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {featured.author}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {featured.authorRole}
                    </div>
                  </div>
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-sits-pink">
                  Read the full article
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Rest of posts */}
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <div className="h-full">
                  <BlogCard post={post} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner
        title="Have a topic you'd like us to cover?"
        highlight="topic"
        description="We write for real businesses. Send us your burning IT questions and our engineers will answer them in an upcoming post."
        primaryLabel="Suggest a Topic"
      />
    </>
  );
}
