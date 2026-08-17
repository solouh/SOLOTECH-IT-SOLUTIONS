import { site } from "./site";
import type { AppIconName } from "./app-icons";

export type App = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  icon: AppIconName;
  color: string;
  softColor: string;
  featured?: boolean;
  /**
   * "live" — published and linked, "pending" — in development,
   * undefined — planned ("Coming soon").
   */
  status?: "live" | "pending";
  /**
   * Paste the real link to this app's dashboard/signup page.
   * If empty, the card links to "#" with a status badge.
   */
  appUrl?: string;
};

export const inventoryBaseUrl = site.inventoryBaseUrl;

export const appCategories = [
  "All",
  "IT Operations",
  "Business",
  "Security",
  "Storage",
];

export const apps: App[] = [
  {
    id: "sits-inventory",
    name: "SITS Inventory",
    category: "Business",
    tagline: "Real-time stock control, zero spreadsheets",
    description:
      "We all need tools that work seamlessly, without issues or unnecessary problems. That’s why SITS Inventory is built to handle the complex parts for you—so you can focus on what you do best, while we take care of the rest.",
    features: ["Multi-warehouse", "Barcode & QR", "Auto reorder points", "Storefront sync"],
    icon: "boxes",
    color: "#167df0",
    softColor: "#e8f1fd",
    featured: true,
    status: "live",
    appUrl: inventoryBaseUrl,
  },
  {
    id: "sits-helpdesk",
    name: "SITS HelpDesk",
    category: "IT Operations",
    tagline: "Support ticketing that never sleeps",
    description:
      "A helpdesk SaaS your team and customers will actually enjoy. Tickets, SLAs, knowledge base and satisfaction scores in one clean dashboard.",
    features: ["Ticket automation", "SLA tracking", "Knowledge base", "CSAT surveys"],
    icon: "headset",
    color: "#e31e62",
    softColor: "#fbe8ef",
    featured: true,
    status: "pending",
  },
  {
    id: "sits-pulse",
    name: "SITS Pulse",
    category: "IT Operations",
    tagline: "Monitor everything, before it breaks",
    description:
      "Uptime and performance monitoring for servers, websites and networks — with alerts that reach you before your customers notice.",
    features: ["Uptime monitoring", "Performance alerts", "Status pages", "Incident reports"],
    icon: "gauge",
    color: "#23b76f",
    softColor: "#e7f7ee",
    featured: true,
    status: "pending",
  },
  {
    id: "sits-vault",
    name: "SITS Vault",
    category: "Storage",
    tagline: "Backups you never have to think about",
    description:
      "Automated cloud backup with instant recovery. Files, databases and full servers — encrypted, versioned and restorable in minutes.",
    features: ["Automated backups", "AES-256 encryption", "Point-in-time restore", "Ransomware-safe"],
    icon: "cloud",
    color: "#7c6cf2",
    softColor: "#efecfd",
    featured: true,
    status: "pending",
  },
  {
    id: "sits-guard",
    name: "SITS Guard",
    category: "Security",
    tagline: "Your security posture, in one pane",
    description:
      "Manage firewalls, endpoints and policies across your entire organization — with live threat alerts and one-click remediation playbooks.",
    features: ["Endpoint protection", "Firewall management", "Threat alerts", "Policy engine"],
    icon: "shield",
    color: "#f08c23",
    softColor: "#fdf0e2",
    status: "pending",
  },
  {
    id: "sits-ledger",
    name: "SITS Ledger",
    category: "Business",
    tagline: "Billing that runs itself",
    description:
      "Invoices, subscriptions and payments built for IT service providers. Recurring billing, client portals and reports your accountant will love.",
    features: ["Recurring billing", "Client portal", "Payment links", "P&L reports"],
    icon: "wallet",
    color: "#14a7a0",
    softColor: "#e5f7f6",
  },
  {
    id: "sits-docs",
    name: "SITS Docs",
    category: "Business",
    tagline: "Contracts and documents, organized",
    description:
      "Store, sign and track every business document in one place — with version history, e-signatures and audit trails out of the box.",
    features: ["E-signatures", "Version history", "Audit trail", "Smart templates"],
    icon: "docs",
    color: "#8e4ec6",
    softColor: "#f3eafa",
  },
  {
    id: "sits-insights",
    name: "SITS Insights",
    category: "Business",
    tagline: "Your business numbers, beautifully",
    description:
      "Connect your apps and turn scattered data into live dashboards — revenue, operations and IT health in one glance.",
    features: ["50+ integrations", "Live dashboards", "Automated reports", "Team sharing"],
    icon: "activity",
    color: "#d43f3f",
    softColor: "#fbeaea",
  },
];
