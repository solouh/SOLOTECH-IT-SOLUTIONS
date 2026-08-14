const techs = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
  "Linux",
  "Windows Server",
  "Fortinet",
  "Cisco",
  "Wi-Fi 7",
  "Tailwind CSS",
  "GitLab CI/CD",
  "Terraform",
];

export function TechMarquee() {
  const items = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden border-b border-border bg-background py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="inline-flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground/70 transition-colors hover:text-sits-pink"
          >
            {tech}
            <span className="size-1.5 rounded-full bg-sits-pink opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}
