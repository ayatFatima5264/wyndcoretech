import { Icon } from "@/components/icons";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Wyndcore Technologies | Our Mission & Vision",
  description:
    "Learn about Wyndcore Technologies, a software and technology company focused on building useful digital products and practical technology solutions.",
  path: "/about",
  image: "/images/og/about.png",
  imageAlt: "About Wyndcore Technologies",
});

const values = [
  {
    icon: "lightbulb" as const,
    title: "Useful innovation",
    text: "We focus on technology that addresses real needs, not novelty for its own sake.",
  },
  {
    icon: "layers" as const,
    title: "Thoughtful engineering",
    text: "We value clarity, maintainability, usability and responsible product decisions.",
  },
  {
    icon: "refresh" as const,
    title: "Continuous improvement",
    text: "We learn, test and refine our products over time.",
  },
  {
    icon: "users" as const,
    title: "User-centred thinking",
    text: "We consider the people using the software at every stage.",
  },
];

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#webpage`,
  url: `${SITE_URL}/about`,
  name: "About Wyndcore Technologies",
  description:
    "Learn about Wyndcore Technologies, our mission, vision and approach to building software products.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema} />

      <PageHero
        eyebrow="About us"
        title="About Wyndcore Technologies"
        description="Wyndcore Technologies (SMC-Private) Limited is a software and technology company focused on creating digital products and exploring practical technology solutions. We aim to turn useful ideas into software experiences that make everyday work simpler and more effective."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        actions={
          <>
            <ButtonLink href="/services" variant="teal" size="lg">
              Explore our capabilities
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outlineLight" size="lg">
              Contact us
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-3xl border border-white/15 bg-white p-6 shadow-card sm:p-8">
            <Logo className="h-8 w-auto" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
              {SITE.legalName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-grey">
              A software and technology company building digital products and
              exploring practical, responsible innovation.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Software", "AI & automation", "Digital products"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-canvas px-3 py-1 text-[0.7rem] font-semibold text-brand-blue"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
              We believe technology should solve clear problems.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-grey sm:text-lg">
              That means starting with user needs, designing thoughtfully,
              engineering carefully and improving products through feedback and
              iteration. Our focus is on building technology that is useful,
              scalable and straightforward to use.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-grey">
              Wyndcore operates as a parent technology company. We develop our
              own software products while exploring how modern software, AI and
              automation can support the way real businesses work. Xelobot, our
              social media management and automation product, is one example of
              that approach.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-divider bg-white p-6 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-blue text-white">
                  <Icon name="target" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  Our mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  To build useful, dependable digital products that help people
                  and businesses work smarter.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-divider bg-white p-6 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-teal-soft text-brand-blue">
                  <Icon name="globe" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  Our vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  To grow as an innovative technology company known for creating
                  practical software products and meaningful digital
                  experiences.
                </p>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-brand-divider bg-white p-6 shadow-soft sm:p-8">
            <h3 className="font-display text-lg font-semibold">
              Company at a glance
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                  Legal name
                </dt>
                <dd className="mt-1 font-medium text-brand-ink">
                  {SITE.legalName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                  Focus
                </dt>
                <dd className="mt-1 text-brand-grey">
                  Software products, AI and automation, digital technology
                  solutions.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                  Product
                </dt>
                <dd className="mt-1 text-brand-grey">
                  Xelobot — social media management and automation.{" "}
                  <a
                    href={SITE.xelobotUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-blue underline decoration-brand-teal/50 underline-offset-2 hover:text-brand-teal"
                  >
                    Visit Xelobot
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-6 rounded-2xl bg-brand-canvas p-4 text-xs leading-relaxed text-brand-grey">
              Detailed company information is published only when verified and
              approved. For any specific question, please use the contact form.
            </div>
            <ButtonLink
              href="/contact"
              variant="outline"
              size="sm"
              className="mt-5 w-full"
            >
              Contact Wyndcore
            </ButtonLink>
          </aside>
        </div>
      </section>

      <section className="section border-y border-brand-divider bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our values"
            title="Principles that shape the work."
            description="We keep these values close when deciding what to build and how to build it."
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="card-hover rounded-3xl border border-brand-divider bg-brand-canvas/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue text-white">
                    <Icon name={value.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-brand-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-brand-divider bg-white px-6 py-10 shadow-soft sm:px-10">
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-teal/10 blur-3xl"
              aria-hidden
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow">Products</span>
                <h2 className="mt-4 text-2xl sm:text-3xl">
                  Explore the Wyndcore product ecosystem.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-grey sm:text-base">
                  Xelobot is our first product, with more ideas in development.
                  Product enquiries are always welcome.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/#products" variant="primary" size="md">
                  Explore Our Products
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="md">
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
