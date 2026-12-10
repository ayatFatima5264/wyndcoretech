import Link from "next/link";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";

type CtaBannerProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string; external?: boolean };
};

export function CtaBanner({
  eyebrow = "Let's build what's next",
  title = "Let's Build What's Next.",
  description = "Have a question, an idea or an interest in our products? We'd be glad to hear from you.",
  primary = { label: "Contact Wyndcore", href: "/contact" },
  secondary = { label: "Explore Products", href: "/#products" },
}: CtaBannerProps) {
  return (
    <section className="container-page pb-16 sm:pb-20">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-navy px-6 py-12 text-white shadow-card sm:px-12 sm:py-16 lg:px-16">
        <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
        <div
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-teal/25 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-brand-blue/50 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-brand-teal-bright">{eyebrow}</span>
            <h2 className="mt-4 text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href={primary.href} variant="teal" size="lg">
              {primary.label}
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
            {secondary ? (
              <ButtonLink
                href={secondary.href}
                external={secondary.external}
                variant="outlineLight"
                size="lg"
              >
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InlineCta({
  label = "Discuss your project",
  href = "/services",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
    >
      {label}
      <Icon
        name="arrowRight"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
