import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Quote, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CTABanner } from "@/components/site/cta-banner";
import { BlogCard } from "@/components/site/blog-card";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { posts, type PostBlock } from "@/lib/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mb-4 mt-10 font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          <span className="mr-3 inline-block h-6 w-1 translate-y-0.5 rounded-full bg-sits-pink align-baseline" />
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote className="my-8 rounded-2xl border-l-4 border-sits-pink bg-muted p-6 md:p-8">
          <Quote className="mb-4 size-6 text-sits-pink" />
          <p className="font-heading text-lg font-medium leading-relaxed tracking-tight text-foreground md:text-xl">
            {block.text}
          </p>
        </blockquote>
      );
    case "list":
      return (
        <ul className="my-6 space-y-3 pl-1">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed text-foreground/85">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sits-pink" />
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p className="my-5 leading-[1.85] text-foreground/80">{block.text}</p>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === slug);
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);
  const next = posts[index - 1];
  const prev = posts[index + 1];

  return (
    <>
      <article className="relative overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-[36rem] rounded-full bg-sits-pink-soft blur-3xl" />

        <div className="container-tight relative pb-14 pt-32 md:pt-40">
          <Reveal>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="/"
                    className="text-muted-foreground transition-colors hover:text-sits-pink"
                  >
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-muted-foreground/70" />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="/blog"
                    className="text-muted-foreground transition-colors hover:text-sits-pink"
                  >
                    Blog
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-muted-foreground/70" />
                <BreadcrumbItem>
                  <span className="line-clamp-1 max-w-56 text-sits-pink">
                    {post.title}
                  </span>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Reveal>

          <div className="mx-auto mt-10 max-w-3xl">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-4">
                <Badge className="border-none bg-sits-pink-soft text-[11px] font-semibold text-sits-pink">
                  <Tag className="mr-1 size-3" />
                  {post.category}
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="size-3.5 text-sits-pink" />
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="size-3.5 text-sits-pink" />
                  {post.readTime}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-balance font-heading text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex items-center gap-4 border-y border-border py-5">
                <span className="grid size-11 place-items-center rounded-full bg-sits-pink-soft text-sm font-semibold text-sits-pink">
                  {post.author.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">{post.author}</div>
                  <div className="text-xs text-muted-foreground">
                    {post.authorRole} · SOLOTECH Information Technology Solutions
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 text-base md:text-[1.05rem]">
                {post.content.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
                {prev ? (
                  <Link
                    href={`/blog/${prev.slug}`}
                    className="group flex flex-col rounded-xl p-5 card-hover"
                  >
                    <span className="text-xs text-muted-foreground">
                      Previous article
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-sits-pink">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="group flex flex-col items-end rounded-xl p-5 text-right card-hover"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      Next article
                      <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-sits-pink">
                      {next.title}
                    </span>
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-muted py-16 md:py-20">
        <div className="container-tight">
          <Reveal className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-sits-pink">
                Keep Reading
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Related <span className="text-gradient">articles</span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-sits-pink"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All articles
            </Link>
          </Reveal>
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <div className="h-full">
                  <BlogCard post={p} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner
        title="Ready to put these ideas to work in your business?"
        highlight="ideas"
        description="Our team turns strategy into working systems. Book a free consultation and let's build your roadmap."
      />
    </>
  );
}
