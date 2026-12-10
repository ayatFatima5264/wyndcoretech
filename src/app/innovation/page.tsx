import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Future Plans & Innovation | Wyndcore Technologies",
  description:
    "Explore how Wyndcore Technologies thinks about emerging ideas, improving its software products and making digital work more useful and accessible.",
  path: "/innovation",
});

const themes = [
  {
    icon: "brain" as const,
    title: "AI-assisted work",
    text: "Exploring ways AI can support research, content and decision-making while keeping people responsible for outcomes.",
  },
  {
    icon: "workflow" as const,
    title: "Practical automation",
    text: "Identifying repeatable processes where automation can reduce administration without hiding important exceptions.",
  },
  {
    icon: "layers" as const,
    title: "SaaS foundations",
    text: "Thinking carefully about onboarding, reliability, permissions and the long-term maintainability of subscription products.",
  },
  {
    icon: "users" as const,
    title: "Accessible experiences",
    text: "Considering clarity, accessibility and usability from the beginning rather than treating them as a final layer.",
  },
];

const approach = [
  {
    title: "Listen",
    text: "Start with the problem people actually describe, not the solution we assume they need.",
  },
  {
    title: "Validate",
    text: "Test whether an idea is useful, feasible and responsible before investing heavily in it.",
  },
  {
    title: "Prototype",
    text: "Build small, learn quickly and keep the scope honest about what has been proven.",
  },
  {
    title: "Refine",
    text: "Improve through feedback, measured outcomes and attention to the details that matter.",
  },
];

const innovationSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/innovation#webpage`,
  url: `${SITE_URL}/innovation`,
  name: "Future Plans & Innovation",
  description:
    "How Wyndcore Technologies explores emerging ideas and improves its software products.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export default function InnovationPage() {
  return (
    <>
      <JsonLd data={innovationSchema} />

      <PageHero
        eyebrow="Innovation"
        title="Looking Ahead"
        description="Technology continues to evolve, and so do the needs of the people who use it. Wyndcore is committed to exploring emerging ideas, improving its software products and identifying practical ways to make digital work more useful, accessible and efficient."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Future Plans & Innovation" },
        ]}
        actions={
          <>
            <ButtonLink href="/contact" variant="teal" size="lg">
              Share an idea
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink
              href={SITE.xelobotUrl}
              variant="outlineLight"
              size="lg"
              external
            >
              Visit Xelobot
            </ButtonLink>
          </>
        }
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Areas of exploration"
            title="Themes we are thinking about."
            description="These are areas of ongoing interest, not announcements of unreleased products or commitments to a timeline."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {themes.map((theme) => (
              <div
                key={theme.title}
                className="card-hover flex gap-4 rounded-3xl border border-brand-divider bg-white p-6 shadow-soft"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-teal-soft text-brand-blue">
                  <Icon name={theme.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {theme.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-divider bg-white">
        <div className="section container-page">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="eyebrow">Our approach</span>
              <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
                Ideas earn their place through evidence.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-grey">
                We prefer small, honest steps over large promises. New ideas are
                explored carefully, tested against real needs and refined until
                they are genuinely useful.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-brand-grey">
                We share information about new products only when it is ready to
                be discussed publicly and approved for release.
              </p>
              <ButtonLink
                href="/about"
                variant="outline"
                size="md"
                className="mt-6"
              >
                About our approach
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </ButtonLink>
            </div>

            <div className="space-y-3">
              {approach.map((step, index) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 rounded-2xl border border-brand-divider bg-brand-canvas/60 p-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-brand-grey">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white sm:p-10">
            <div className="absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
            <div
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-teal/20 blur-3xl"
              aria-hidden
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow text-brand-teal-bright">
                  Current product
                </span>
                <h2 className="mt-4 text-2xl text-white sm:text-3xl">
                  Xelobot is available today.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                  Our social media management and automation product has its own
                  website, where you can explore its features and current
                  offering.
                </p>
              </div>
              <ButtonLink
                href={SITE.xelobotUrl}
                variant="teal"
                size="lg"
                external
                className="shrink-0"
              >
                Explore Xelobot
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ideas welcome"
        title="Working on something interesting?"
        description="If you have a question about our direction, a product idea or a technology challenge, we would like to hear about it."
        primary={{ label: "Contact Wyndcore", href: "/contact" }}
        secondary={{ label: "Technology capabilities", href: "/services" }}
      />
    </>
  );
}
