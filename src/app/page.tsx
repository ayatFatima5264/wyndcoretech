import Link from "next/link";
import { ArticleCard } from "@/components/blog/article-card";
import { HeroSlider } from "@/components/home/hero-slider";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { ARTICLES } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { SITE, SITE_URL } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Wyndcore Technologies | Technology That Moves Businesses Forward",
  description:
    "Wyndcore Technologies builds software products and explores practical AI, automation and digital technology solutions for modern businesses.",
  path: "/",
});

const principles = [
  {
    icon: "target" as const,
    title: "Clarity before complexity",
    text: "We start with the problem, the workflow and the people involved before choosing tools or writing code.",
  },
  {
    icon: "bolt" as const,
    title: "Practical over trendy",
    text: "We use AI and automation where they add real value, not simply because they are new or fashionable.",
  },
  {
    icon: "layers" as const,
    title: "Foundations that last",
    text: "Maintainable architecture, documented decisions and enough flexibility to grow with the business.",
  },
  {
    icon: "users" as const,
    title: "People stay in control",
    text: "Technology supports judgement. People keep ownership of decisions, approvals and customer relationships.",
  },
];

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: `${SITE.name} | ${SITE.tagline}`,
  description: SITE.description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageSchema} />
      <HeroSlider />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.7rem]">
              A technology company built around{" "}
              <span className="text-gradient-dark">practical progress.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-grey sm:text-lg">
              Wyndcore Technologies is a software and technology company. We
              build digital products, develop software for businesses and
              explore how AI and automation can remove repetitive work without
              adding unnecessary complexity.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-grey">
              Our work sits at the intersection of product thinking,
              engineering and everyday business operations — which is exactly
              where useful technology begins.
            </p>
            <div className="mt-7">
              <ButtonLink href="/about" variant="outline">
                More about Wyndcore
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: "code" as const,
                title: "We build",
                text: "Websites, web applications and software products designed around real workflows.",
              },
              {
                icon: "robot" as const,
                title: "We automate",
                text: "Practical AI and automation that reduce repetitive steps and improve consistency.",
              },
              {
                icon: "globe" as const,
                title: "We grow",
                text: "Digital foundations that help businesses present clearly, reach the right people and improve over time.",
              },
              {
                icon: "handshake" as const,
                title: "We partner",
                text: "Direct, transparent collaboration with the people who will use and maintain the result.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="card-hover rounded-2xl border border-brand-divider bg-white p-6 shadow-soft"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-teal-soft text-brand-blue">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-divider bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title="Capabilities that cover the full journey."
            description="From the first concept to a maintained product, our services are organised around the work businesses actually need."
            action={{ label: "View all services", href: "/services" }}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/services#${category.id}`}
                className="card-hover group flex h-full flex-col rounded-3xl border border-brand-divider bg-brand-canvas/60 p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue text-white shadow-soft transition-colors duration-300 group-hover:bg-brand-teal group-hover:text-brand-navy">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brand-teal">
                  {category.tagline}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                  {category.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-grey">
                  {category.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {category.services.slice(0, 3).map((service) => (
                    <li
                      key={service.title}
                      className="flex items-start gap-2 text-xs text-brand-grey"
                    >
                      <Icon
                        name="check"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal"
                      />
                      <span className="line-clamp-1">{service.title}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors group-hover:text-brand-teal">
                  Explore
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="section scroll-mt-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Products"
            title="Software products under the Wyndcore umbrella."
            description="Alongside client work, Wyndcore develops its own software products. Xelobot is the first product in that ecosystem, with more in development."
            action={{ label: "Future plans", href: "/innovation" }}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="relative isolate overflow-hidden rounded-[1.8rem] bg-brand-navy p-6 text-white sm:p-9">
              <div
                className="absolute inset-0 bg-grid-dark opacity-50"
                aria-hidden
              />
              <div
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-teal/25 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-brand-teal-bright">
                    <Icon name="sparkles" className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal/15 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-brand-teal-bright">
                      Product
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Xelobot
                    </h3>
                  </div>
                </div>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                  Xelobot is an AI-powered social media management and
                  automation platform. It is an independent product with its
                  own website, built and operated under Wyndcore Technologies.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Social media management",
                    "AI-assisted workflows",
                    "An independent product",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href={SITE.xelobotUrl}
                    variant="teal"
                    size="md"
                    external
                  >
                    Visit Xelobot
                    <Icon name="arrowUpRight" className="h-4 w-4" />
                  </ButtonLink>
                  <Link
                    href="/innovation"
                    className="text-sm font-semibold text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
                  >
                    See what&apos;s next
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-[1.8rem] border border-brand-divider bg-white p-6 sm:p-8">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-teal-soft text-brand-blue">
                  <Icon name="rocket" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  More products in development
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-grey">
                  Wyndcore continues to explore new software products and
                  technology concepts. New ideas are shaped carefully, with the
                  same focus on clarity and usefulness as our client work.
                </p>
              </div>
              <div className="rounded-2xl bg-brand-canvas p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                  Explore the roadmap
                </p>
                <Link
                  href="/innovation"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
                >
                  Future plans & innovation
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
        <div
          className="absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-blue/60 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <span className="eyebrow text-brand-teal-bright">
                How we think
              </span>
              <h2 className="mt-4 text-3xl leading-[1.12] text-white sm:text-4xl">
                Technology should make work clearer, not noisier.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/65">
                These principles guide how we choose problems, build solutions
                and decide when automation genuinely helps.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors hover:border-brand-teal/40 hover:bg-white/[0.06]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-teal/15 text-brand-teal-bright">
                    <Icon name={principle.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {principle.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Insights"
            title="Ideas on software, automation and technology."
            description="Practical perspectives for teams considering how technology can support their work."
            action={{ label: "Visit the blog", href: "/blog" }}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
