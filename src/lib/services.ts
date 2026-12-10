import type { IconName } from "@/components/icons";

export type Service = {
  title: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  icon: IconName;
  tagline: string;
  description: string;
  services: Service[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "software-development",
    title: "Software & Website Development",
    icon: "code",
    tagline: "Modern, maintainable digital products",
    description:
      "We design and build websites, web applications and software products with a focus on clear architecture, usability and long-term maintainability.",
    services: [
      {
        title: "Business Website Development",
        description:
          "Professional, fast-loading websites that present your business clearly, guide visitors to the right information and work well on every screen size.",
      },
      {
        title: "Corporate Website Development",
        description:
          "Structured, content-rich corporate websites with the navigation, accessibility and search foundations larger organisations expect.",
      },
      {
        title: "E-commerce Website Development",
        description:
          "Product catalogues, carts and checkout flows designed to make browsing and purchasing straightforward, with the controls needed to keep a store current.",
      },
      {
        title: "Custom Web Application Development",
        description:
          "Purpose-built web applications for specific workflows, using modern front-end and back-end technologies and an emphasis on clarity and reliability.",
      },
      {
        title: "SaaS Product Development",
        description:
          "Subscription-based products built around real user needs, with attention to onboarding, account management and a foundation that can grow over time.",
      },
      {
        title: "Custom Software Development",
        description:
          "Tailored software that supports the way a team actually works, from internal tools to customer-facing systems, designed for maintainability.",
      },
      {
        title: "Website Redesign & Maintenance",
        description:
          "Thoughtful redesigns that improve clarity, performance and accessibility, plus ongoing maintenance to keep content, dependencies and interfaces healthy.",
      },
      {
        title: "API Development & Integrations",
        description:
          "Well-documented APIs and integrations that let separate tools exchange data reliably and reduce repetitive manual work between systems.",
      },
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    icon: "sparkles",
    tagline: "Practical intelligence for everyday work",
    description:
      "We apply artificial intelligence and workflow automation where they genuinely help: reducing repetitive effort, supporting decisions and making processes more consistent.",
    services: [
      {
        title: "AI-Powered Solutions",
        description:
          "Focused AI features and tools that address a specific business need, designed with clear boundaries, human oversight and realistic expectations.",
      },
      {
        title: "Business Process Automation",
        description:
          "Automation for frequent, well-defined processes such as routing requests, tracking approvals and moving information between the tools a team already uses.",
      },
      {
        title: "AI Chatbots & Virtual Assistants",
        description:
          "Conversational assistants that answer common questions, collect details and hand off to people when a situation needs human judgement.",
      },
      {
        title: "Workflow Automation",
        description:
          "Connected, repeatable workflows that reduce manual coordination, keep handoffs clear and make it easier to see what is complete and what needs attention.",
      },
      {
        title: "AI Integration",
        description:
          "Integration of AI services into existing products and processes, with sensible safeguards around accuracy, privacy and the actions a system is allowed to take.",
      },
      {
        title: "Custom AI-Based Software Solutions",
        description:
          "Custom software that uses language, classification or pattern recognition to support real tasks, validated against realistic examples before wider use.",
      },
    ],
  },
  {
    id: "it-technology",
    title: "IT & Technology Services",
    icon: "server",
    tagline: "A dependable technical foundation",
    description:
      "From architecture and data to integration and support, we help keep the technology behind a product stable, understandable and ready for change.",
    services: [
      {
        title: "IT Consulting",
        description:
          "Clear, practical guidance on technology decisions, architecture, tool selection and the trade-offs that affect cost, speed and long-term maintainability.",
      },
      {
        title: "Cloud-Based Solutions",
        description:
          "Cloud hosting, deployment and infrastructure planning that fits the size of a product and can be adjusted as requirements and usage grow.",
      },
      {
        title: "Database Design & Development",
        description:
          "Database structures and queries designed for integrity, sensible performance and data that remains understandable as an application evolves.",
      },
      {
        title: "System Integration",
        description:
          "Connecting applications, services and data sources so information flows between systems without unnecessary duplication or manual re-entry.",
      },
      {
        title: "Technical Support & Maintenance",
        description:
          "Ongoing support for live systems, including issue investigation, dependency updates, monitoring guidance and controlled improvements.",
      },
      {
        title: "Software Testing & Quality Assurance",
        description:
          "Structured testing across key user journeys, edge cases and supported devices to catch problems before they reach the people using the product.",
      },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: "megaphone",
    tagline: "Help the right people find your work",
    description:
      "We help businesses present their products clearly online, improve technical foundations and build a consistent presence across the channels that matter to them.",
    services: [
      {
        title: "Search Engine Optimization (SEO)",
        description:
          "On-page and content-focused SEO that improves relevance and clarity for the searches a business genuinely wants to be found for.",
      },
      {
        title: "Technical SEO",
        description:
          "Crawlability, metadata, site structure, performance and structured data improvements that help search engines understand and index a website correctly.",
      },
      {
        title: "Content Marketing",
        description:
          "Useful, well-structured content that answers real questions, supports search visibility and gives visitors a reason to return.",
      },
      {
        title: "Social Media Marketing",
        description:
          "Channel-appropriate content and campaign planning that reflects the audience, the platform and the goals of the business.",
      },
      {
        title: "Social Media Management",
        description:
          "Organised planning, publishing and reporting workflows that keep a social presence consistent without turning it into an unmanageable daily task.",
      },
      {
        title: "Digital Advertising Campaigns",
        description:
          "Campaign setup, tracking and iteration across relevant platforms, with clear reporting so spending can be reviewed against real outcomes.",
      },
      {
        title: "Online Brand Presence",
        description:
          "Consistent messaging, visual direction and page structure that help a business look credible and recognisable across its digital touchpoints.",
      },
      {
        title: "Website Performance & Conversion Optimization",
        description:
          "Performance and usability improvements that reduce friction, make pages easier to use and help visitors complete the actions that matter.",
      },
    ],
  },
];

export const SERVICE_CATEGORY_NAV = SERVICE_CATEGORIES.map((category) => ({
  id: category.id,
  title: category.title,
  icon: category.icon,
}));
