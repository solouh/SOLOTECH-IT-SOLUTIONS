import Link from "next/link";
import { ArrowLeft, Radar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-background px-4">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-sits-pink-soft blur-3xl" />
      <div className="relative text-center">
        <span className="mx-auto grid size-16 animate-float place-items-center rounded-2xl bg-sits-pink">
          <Radar className="size-7 text-white" />
        </span>
        <p className="mt-8 font-heading text-8xl font-bold tracking-tight text-gradient md:text-9xl">
          404
        </p>
        <h1 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Signal lost in the grid
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back online.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            className="group h-11 bg-foreground px-7 font-semibold text-background transition-colors hover:bg-sits-pink"
            render={<Link href="/" />}
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Button>
          <Button
            variant="outline"
            className="h-11 border-input bg-background px-7 font-semibold text-foreground transition-colors hover:border-foreground"
            render={<Link href="/contact" />}
          >
            Contact Support
          </Button>
        </div>
      </div>
    </section>
  );
}
