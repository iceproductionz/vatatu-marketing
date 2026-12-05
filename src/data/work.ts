export type WorkCategory = "own-products" | "client-work";

export interface WorkLink {
  label: string;
  href: string;
  external: boolean;
}

export interface WorkScreen {
  id: string;
  label: string;
  url: string;
  src: string;
  alt: string;
}

export interface WorkItem {
  id: string;
  category: WorkCategory;
  categoryLabel: string;
  dotClass: "dot-coral" | "dot-green" | "dot-marigold";
  title: string;
  timeframe: string;
  summary: string;
  outcome: string;
  stack: string[];
  screens?: WorkScreen[];
  preview?: "kept";
  links: WorkLink[];
  wide: boolean;
}

/* Structured work catalogue for Vatatu Limited.
 * Separates ventures built in-house from client and external
 * company engagements.
 *
 * NOTE (AGENTS.md legal rule 1):
 * Do not add third-party client or employer names without written permission.
 * Replace generic sector descriptions only once written approval is in place.
 */
export const WORK_ITEMS: WorkItem[] = [
  {
    id: "chikara-intelligence",
    category: "own-products",
    categoryLabel: "Venture",
    dotClass: "dot-green",
    title: "Chikara Intelligence",
    timeframe: "May 2025 to present",
    summary:
      "A real-time B2B people and organisation intelligence platform founded and built independently for executive search firms, private equity teams, and go-to-market leaders.",
    outcome:
      "Tracks over 1.7 million daily-refreshed profiles, 5 million organisations globally, and 7,000+ weekly signals, with versioned REST APIs, an MCP server, white-label client portals, and production AI workflows.",
    stack: ["MCP", "Client Portal", "REST APIs", "AI Workflows"],
    screens: [
      {
        id: "dashboard",
        label: "Dashboard",
        url: "app.chikaraintel.com/dashboard",
        src: "/images/work/chikara-dashboard.png",
        alt: "Chikara Intelligence live dashboard interface",
      },
      {
        id: "organisations",
        label: "Organisations",
        url: "app.chikaraintel.com/organisations",
        src: "/images/work/chikara-organisation-aum.png",
        alt: "Chikara Intelligence organisation and assets overview",
      },
      {
        id: "portal",
        label: "Client Portal",
        url: "portal.chikaraintel.com/briefing",
        src: "/images/work/chikara-client-portal.png",
        alt: "Chikara Intelligence white-label client delivery portal",
      },
    ],
    links: [
      {
        label: "Visit chikaraintel.com",
        href: "https://chikaraintel.com/",
        external: true,
      },
    ],
    wide: true,
  },
  {
    id: "kept",
    category: "own-products",
    categoryLabel: "Venture",
    dotClass: "dot-coral",
    title: "Kept",
    timeframe: "Limited trials",
    summary:
      "Consumer product. Kept is a calm family organiser app built around everyday planning, community support, and SEND-friendly routines so schedules and household admin stay in one reliable place.",
    outcome:
      "Currently in limited trials and active engineering at Vatatu Limited. Email hello@vatatu.co if you would like to hear when new trial places open.",
    stack: ["Planning", "Family", "Community", "SEND", "Web & mobile"],
    preview: "kept",
    links: [
      {
        label: "Email about Kept trials",
        href: "mailto:hello@vatatu.co?subject=Kept%20limited%20trials",
        external: false,
      },
    ],
    wide: true,
  },
  {
    id: "public-sector-delivery",
    category: "client-work",
    categoryLabel: "External contract",
    dotClass: "dot-green",
    title: "UK public-sector digital services",
    timeframe: "2025 to present",
    summary:
      "Independent contract engineering for national UK public-sector platforms, including high-demand booking APIs for a national driver portal and discovery, architecture, and a shared FHIR engineering package for a national virtual consultation service.",
    outcome:
      "Built to UK Government Digital Service standards with interoperable healthcare APIs and modern cloud backends replacing legacy integrations.",
    stack: ["TypeScript", "Node.js", "AWS", "FHIR APIs", "GDS standards"],
    links: [],
    wide: false,
  },
  {
    id: "bespoke-client-software",
    category: "client-work",
    categoryLabel: "Client practice",
    dotClass: "dot-coral",
    title: "Bespoke web applications, portals, and operational tools",
    timeframe: "Active client delivery",
    summary:
      "End-to-end websites, customer portals, and bespoke operational software for organisations across industries, from growing businesses to property and estate operations.",
    outcome:
      "Delivered with clear scope, direct senior engineering, maintainable codebases, and ongoing post-launch support.",
    stack: ["Next.js", "TypeScript", "AWS", "APIs & automation"],
    links: [
      {
        label: "Start a conversation",
        href: "#contact",
        external: false,
      },
    ],
    wide: false,
  },
  {
    id: "enterprise-platforms",
    category: "client-work",
    categoryLabel: "Prior company delivery",
    dotClass: "dot-marigold",
    title: "Procurement, rail, and supply chain platforms",
    timeframe: "Engineering track record",
    summary:
      "Multi-tenant cloud procurement software, live rolling-stock and multi-vendor rail programme tracking, and interactive supply chain risk and spend analytics platforms delivered for UK consultancies and infrastructure teams.",
    outcome:
      "Replaced spreadsheet-heavy workflows with multi-tenant AWS platforms supporting live enterprise workshops and multi-million-pound spend oversight.",
    stack: ["Multi-tenant SaaS", "AWS", "Data analytics", "PHP & TypeScript"],
    links: [],
    wide: false,
  },
];
