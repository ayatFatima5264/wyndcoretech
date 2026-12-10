import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/icons";
import { CurrentYear } from "@/components/ui/current-year";
import { SERVICE_CATEGORY_NAV } from "@/lib/services";
import { CONTACT, FOOTER_LINKS, PRODUCTS, SITE } from "@/lib/site";

export function SiteFooter() {
  const xelobot = PRODUCTS.find((product) => product.href);

  return (
    <footer className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
      <div
        className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-blue/50 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-36 bottom-0 h-96 w-96 rounded-full bg-brand-teal/15 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative">
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Wyndcore Technologies home"
              className="inline-flex w-fit items-center self-start rounded-lg bg-white px-3 py-2"
            >
              <Logo variant="footer" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              {SITE.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-brand-teal-bright">
              {SITE.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                Contact us
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
              {xelobot?.href ? (
                <a
                  href={xelobot.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-teal/15 px-4 py-2 text-xs font-semibold text-brand-teal-bright transition-colors hover:bg-brand-teal/25"
                >
                  {xelobot.name}
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>

          <FooterColumn title="Company" links={FOOTER_LINKS.company} />

          <FooterColumn
            title="Services"
            links={SERVICE_CATEGORY_NAV.map((category) => ({
              label: category.title,
              href: `/services#${category.id}`,
            }))}
          />

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-brand-teal-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-brand-teal-bright"
                >
                  Contact form
                </Link>
              </li>
              {CONTACT.email ? (
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="transition-colors hover:text-brand-teal-bright"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {SITE.legalName}. All rights reserved.
          </p>
          <p className="text-white/40">
            Building software products and practical technology solutions.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/65 transition-colors hover:text-brand-teal-bright"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
