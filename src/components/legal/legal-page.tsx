import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/ui/page-hero";
import { CONTACT } from "@/lib/site";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

type LegalPageProps = {
  title: string;
  description: string;
  breadcrumb: string;
  updated: string;
  currentHref: string;
  children: ReactNode;
};

export function LegalPage({
  title,
  description,
  breadcrumb,
  updated,
  currentHref,
  children,
}: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: breadcrumb }]}
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
          <div className="min-w-0">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-divider bg-white px-4 py-2 text-xs font-medium text-brand-grey shadow-soft">
              <Icon name="calendar" className="h-3.5 w-3.5 text-brand-teal" />
              Last updated: {updated}
            </div>
            <div className="prose-article max-w-none">{children}</div>
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-brand-divider bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                Legal documents
              </p>
              <ul className="mt-3 space-y-1">
                {legalLinks.map((link) => {
                  const active = link.href === currentHref;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={
                          active
                            ? "flex items-center justify-between rounded-lg bg-brand-canvas px-3 py-2 text-sm font-semibold text-brand-blue"
                            : "flex items-center justify-between rounded-lg px-3 py-2 text-sm text-brand-grey transition-colors hover:bg-brand-canvas hover:text-brand-blue"
                        }
                      >
                        {link.label}
                        <Icon name="arrowRight" className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-divider bg-brand-navy p-5 text-white shadow-soft">
              <p className="font-display text-base font-semibold text-white">
                Questions about this policy?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Please use the contact form and mention the policy you are
                asking about.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal-bright transition-colors hover:text-white"
              >
                Contact us
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-brand-divider bg-white p-5 text-xs leading-relaxed text-brand-grey shadow-soft">
              <p className="font-semibold text-brand-ink">Email</p>
              {CONTACT.email ? (
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-1 block break-all text-brand-blue underline decoration-brand-teal/50 underline-offset-2"
                >
                  {CONTACT.email}
                </a>
              ) : (
                <p className="mt-1">{CONTACT.emailPlaceholder}</p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
