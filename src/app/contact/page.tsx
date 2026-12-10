import { ContactForm } from "@/components/forms/contact-form";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, SITE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Wyndcore Technologies",
  description:
    "Get in touch with Wyndcore Technologies with a question about our company, software products or technology capabilities.",
  path: "/contact",
  image: "/images/og/contact.png",
  imageAlt: "Contact Wyndcore Technologies",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact Wyndcore Technologies",
  description:
    "Contact Wyndcore Technologies about the company, software products or technology capabilities.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />

      <PageHero
        eyebrow="Contact"
        title="Contact Wyndcore Technologies"
        description="Have a question about Wyndcore Technologies or one of our products? Send us a message and tell us what you'd like to discuss."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <div className="mb-6">
              <span className="eyebrow">Send a message</span>
              <h2 className="mt-4 text-2xl sm:text-3xl">
                Tell us what you would like to discuss.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-grey sm:text-base">
                Share a few details and we will review your message. Fields
                marked with an asterisk are required.
              </p>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-brand-divider bg-white p-6 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-teal-soft text-brand-blue">
                <Icon name="mail" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                Email
              </h3>
              {CONTACT.email ? (
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-2 inline-block break-all text-sm font-semibold text-brand-blue underline decoration-brand-teal/50 underline-offset-2 hover:text-brand-teal"
                >
                  {CONTACT.email}
                </a>
              ) : (
                <>
                  <p className="mt-2 rounded-lg border border-dashed border-brand-divider bg-brand-canvas px-3 py-2 text-sm font-semibold text-brand-ink">
                    {CONTACT.emailPlaceholder}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-brand-grey">
                    {CONTACT.emailPendingNote}
                  </p>
                </>
              )}
            </div>

            <div className="rounded-3xl border border-brand-divider bg-white p-6 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-blue text-white">
                <Icon name="sparkles" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                Product enquiries
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                Questions about Xelobot can be sent through the form, or you can
                visit the product website directly.
              </p>
              <a
                href={SITE.xelobotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
              >
                Visit Xelobot
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-3xl border border-brand-divider bg-white p-6 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-teal-soft text-brand-blue">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                Your privacy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                We use the information you provide only to respond to your
                enquiry. Read our{" "}
                <a
                  href="/privacy-policy"
                  className="font-semibold text-brand-blue underline decoration-brand-teal/50 underline-offset-2 hover:text-brand-teal"
                >
                  Privacy Policy
                </a>{" "}
                for details.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-divider bg-brand-canvas/60 p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-brand-ink">
                Before you send
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-brand-grey">
                <li className="flex gap-2">
                  <Icon
                    name="check"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal"
                  />
                  Tell us which product or capability the message relates to.
                </li>
                <li className="flex gap-2">
                  <Icon
                    name="check"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal"
                  />
                  Avoid sending passwords, payment details or sensitive
                  documents through this form.
                </li>
                <li className="flex gap-2">
                  <Icon
                    name="check"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal"
                  />
                  Use a business email address where possible.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
