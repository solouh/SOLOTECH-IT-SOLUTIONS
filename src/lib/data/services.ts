import {
  CloudCog,
  Code2,
  Globe,
  Network,
  ServerCog,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  accent: "cyan" | "violet" | "blue" | "fuchsia";
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Blazing-fast sites that convert visitors into customers.",
    description:
      "From corporate sites to full e-commerce platforms, we design and build responsive, SEO-ready web experiences on modern stacks — engineered for speed, accessibility and growth.",
    features: [
      "Corporate & marketing websites",
      "E-commerce and storefronts",
      "Web apps & portals",
      "SEO & performance optimization",
    ],
    icon: Globe,
    accent: "cyan",
  },
  {
    slug: "software-development",
    title: "Software Development",
    tagline: "Custom software built around the way you work.",
    description:
      "We architect, develop and maintain bespoke business systems — CRMs, ERPs, inventory and automation tools — that streamline operations and scale with you.",
    features: [
      "Custom business applications",
      "Inventory & POS systems",
      "API development & integrations",
      "Legacy system modernization",
    ],
    icon: Code2,
    accent: "violet",
  },
  {
    slug: "managed-it-support",
    title: "Managed IT Support",
    tagline: "Your in-house IT team, without the in-house cost.",
    description:
      "Proactive monitoring, helpdesk and on-site support keep your systems healthy around the clock, so your team stays productive and downtime stays near zero.",
    features: [
      "24/7 monitoring & helpdesk",
      "Hardware & software maintenance",
      "Backup & disaster recovery",
      "Employee onboarding & training",
    ],
    icon: ServerCog,
    accent: "blue",
  },
  {
    slug: "networking-solutions",
    title: "Networking Solutions",
    tagline: "Enterprise-grade connectivity from edge to core.",
    description:
      "We design, install and secure wired and wireless networks — from structured cabling to Wi-Fi 7 — so every device, office and branch stays connected.",
    features: [
      "Network design & cabling",
      "Wi-Fi & fiber deployment",
      "Switches, routers & firewalls",
      "VPN & remote access setup",
    ],
    icon: Network,
    accent: "fuchsia",
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    tagline: "Move to the cloud with zero turbulence.",
    description:
      "From migration to managed infrastructure, we help you harness the cloud's flexibility and cut costs — with the right architecture for your workloads.",
    features: [
      "Cloud migration & consulting",
      "Managed hosting & VPS",
      "Office 365 & Google Workspace",
      "Cost optimization & scaling",
    ],
    icon: CloudCog,
    accent: "cyan",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    tagline: "Stay ahead of threats before they strike.",
    description:
      "We harden your defenses with audits, endpoint protection and employee awareness training — keeping your data, reputation and operations safe.",
    features: [
      "Security audits & risk assessment",
      "Endpoint & network protection",
      "Firewall & email security",
      "Incident response & recovery",
    ],
    icon: ShieldCheck,
    accent: "violet",
  },
];
