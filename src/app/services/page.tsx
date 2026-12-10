import Link from "next/link";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Technology Capabilities & Services | Wyndcore Technologies",
  description:
    "Explore Wyndcore's capabilities across software engineering, AI and automation, IT and technology services, and digital marketing.",
  path: "/services",
  image: "/images/og/services.png",
  imageAlt: "Wyndcore technology capabilities",
});

const process = [
  {
    title: "Discover",
    text: "Understand the problem, the people and the constraints before proposing a solution.",
    icon: "search" as const,
  },
  {
    title: "Design",
    text: "Shape the experience and the technical approach around clarity and maintainability.",
    icon: "pen" as const,
  },
  {
    title: "Build",
    text: "Engineer in deliberate steps, with visible progress and room for feedback.",
    icon: "code" as const,
  },
  {
    title: "Improve",
    text: "Review what is working, refine the details and keep the foundation healthy.",
    icon: "refresh" as const,
  },
];

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/services#webpage`,
  url: `${SITE_URL}/services`,
  name: "Technology Capabilities & Services",
  description:
    "Wyndcore's capabilities across software engineering, AI and automation, IT services and digital marketing.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
  hasPart: SERVICE_CATEGORIES.map((category) => ({
    "@type": "ItemList",
    name: category.title,
    itemListElement: category.services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
    })),
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={collectionSchema} />

      <PageHero
        eyebrow="Services & capabilities"
        title="Technology Capabilities"
        description="We work across modern software technologies to shape digital products, intelligent workflows and practical automation. Our focus is on building technology that is useful, scalable and straightforward to use."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        actions={
          <>
            <ButtonLink href="/contact" variant="teal" size="lg">
              Discuss an idea
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href="/#products" variant="outlineLight" size="lg">
              Explore products
            </ButtonLink>
          </>
        }
      />

      <div className="border-b border-brand-divider bg-white">
        <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-4">
          <span className="shrink-0 py-2 pr-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
            Jump to
          </span>
          {SERVICE_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`#${category.id}`}
              className="shrink-0 rounded-full border border-brand-divider bg-brand-canvas/60 px-4 py-2 text-xs font-semibold text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-blue"
            >
              {category.title}
            </Link>
          ))}
        </div>
      </div>

      {SERVICE_CATEGORIES.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-24 border-b border-brand-divider ${
            categoryIndex % 2 === 0 ? "bg-brand-canvas" : "bg-white"
          }`}
        >
          <div className="container-page py-14 sm:py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div className="h-fit lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-blue text-white shadow-soft">
                    <Icon name={category.icon} className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">
                    Capability 0{categoryIndex + 1}
                  </span>
                </div>
                <h2 className="mt-5 text-2xl leading-tight sm:text-3xl">
                  {category.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-brand-teal">
                  {category.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-grey sm:text-base">
                  {category.description}
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
                >
                  Discuss this capability
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {category.services.map((service) => (
                  <div
                    key={service.title}
                    className="group rounded-2xl border border-brand-divider bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/50 hover:shadow-card"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-teal-soft text-brand-blue">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <h3 className="font-display text-base font-semibold leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 pl-9 text-sm leading-relaxed text-brand-grey">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
              A deliberate path from idea to improvement.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-grey">
              We keep the process clear and collaborative, so decisions are
              understood and the result can be maintained long after launch.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-brand-divider bg-white p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-teal-soft text-brand-blue">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-semibold text-brand-divider">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-brand-grey">
            These capabilities describe how we work with technology. Specific
            engagements, scope and commercial terms are agreed individually.
          </p>
        </div>
      </section>

      <CtaBanner
        eyebrow="Start a conversation"
        title="Have a problem worth solving?"
        description="Tell us what you are working on. We will help you think through the right approach — clearly and without unnecessary jargon."
        primary={{ label: "Contact Wyndcore", href: "/contact" }}
        secondary={{ label: "Explore products", href: "/#products" }}
      />
    </>
  );
}
