export const siteConfig = {
  name: "Stacka",
  tagline: "The kanban your team actually wants to open.",
  description:
    "Stacka is the modern kanban for teams who ship. Boards, automations, and real-time collaboration that feel instant — built for product, design and engineering teams.",
  url: "https://stacka.app",
  ogImage: "/og.png",
  links: {
    twitter: "https://twitter.com/stackahq",
    github: "https://github.com/stackahq",
    linkedin: "https://linkedin.com/company/stackahq",
  },
} as const

export type NavItem = {
  label: string
  href: string
  description?: string
}

export const mainNav: NavItem[] = [
  { label: "Product", href: "/features" },
  { label: "Customers", href: "/customers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Changelog", href: "/changelog" },
  { label: "Contact", href: "/contact" },
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/changelog#roadmap" },
      { label: "Integrations", href: "/features#integrations" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Customers", href: "/customers" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/contact#careers" },
      { label: "Brand kit", href: "/contact#brand" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Documentation", href: "/features" },
      { label: "Help center", href: "/contact" },
      { label: "API reference", href: "/features" },
      { label: "Status", href: "/changelog" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/contact" },
      { label: "Terms", href: "/contact" },
      { label: "DPA", href: "/contact" },
      { label: "Security", href: "/contact" },
    ],
  },
]
