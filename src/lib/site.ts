export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://wyndcore.example"
).replace(/\/+$/, "");

export const SITE = {
  name: "Wyndcore Technologies",
  legalName: "WYNDCORE TECHNOLOGIES (SMC-PRIVATE) LIMITED",
  shortName: "Wyndcore",
  tagline: "Technology That Moves Businesses Forward",
  description:
    "Wyndcore Technologies builds software products and explores practical AI, automation and digital technology solutions for modern businesses.",
  url: SITE_URL,
  logo: "/brand/wyndcore-logo-full.png",
  ogImage: "/images/og/default.png",
  xelobotUrl: "https://xelobot.com",
  locale: "en_US",
} as const;

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  emailPlaceholder: "[ADD APPROVED PUBLIC COMPANY EMAIL]",
  emailPendingNote:
    "The official public contact email is pending approval. Until it is published, please use the contact form on this page.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type Product = {
  name: string;
  description: string;
  href?: string;
  external?: boolean;
  comingSoon?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    name: "Xelobot",
    description: "AI-powered social media management and automation platform.",
    href: "https://xelobot.com",
    external: true,
  },
  {
    name: "More products in development",
    description: "New software products are being shaped under the Wyndcore umbrella.",
    comingSoon: true,
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Future Plans & Innovation", href: "/innovation" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
} as const;

export const SERVICE_OPTIONS = [
  "Software & Website Development",
  "AI & Automation",
  "IT & Technology Services",
  "Digital Marketing",
  "Product enquiry (Xelobot)",
  "General question",
] as const;
