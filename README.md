# SOLOTECH-IT-SOLUTIONS

**SITS — SOLOTECH Information Technology Solutions** company website.

A modern SaaS-style showcase site for SOLOTECH Information Technology Solutions (SITS), built with Next.js 16, shadcn/ui (Base UI), Tailwind CSS v4, and Motion. Features a JetBrains-inspired light/dark theme with one-click dark mode toggle.

## Pages

- **Home** — hero with SITS app ecosystem grid, stats, services, process, featured apps, testimonials, blog highlights
- **Services** — web development, software development, managed IT support, networking, cloud, cybersecurity + FAQ
- **Products** — SITS SaaS app suite (HelpDesk, Inventory, Pulse, Vault, Guard, Ledger, Docs, Insights) with links to each app
- **Blog** — article grid + full article pages (static content)
- **About** — story, mission/vision, values, timeline, team
- **Contact** — display-only form with success toast

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI)
- next-themes (dark mode)
- Motion (animations)
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: if port 3000 is busy, run `npm run dev -- -p 3100`.

## Editing Content

All site content is plain data files — no backend needed:

| Content | File |
|---|---|
| SaaS app links, products | `src/lib/data/apps.ts` |
| Inventory store URL, contact info, socials | `src/lib/data/site.ts` |
| Services | `src/lib/data/services.ts` |
| Blog posts | `src/lib/data/posts.ts` |
| Team, timeline, testimonials, FAQs | `src/lib/data/company.ts` |

To link an app: set `appUrl` in `src/lib/data/apps.ts`. Apps without `appUrl` show a "Coming soon" badge.
