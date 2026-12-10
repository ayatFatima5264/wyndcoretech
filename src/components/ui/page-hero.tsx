import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
      <div
        className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-teal/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-52 -left-32 h-[28rem] w-[28rem] rounded-full bg-brand-blue/50 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative py-14 sm:py-16 lg:py-24">
        <div
          className={
            aside
              ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]"
              : ""
          }
        >
          <div className="max-w-3xl">
            {breadcrumbs ? (
              <Breadcrumbs
                items={breadcrumbs}
                tone="dark"
                className="mb-6"
              />
            ) : null}
            <span className="eyebrow text-brand-teal-bright">{eyebrow}</span>
            <h1 className="mt-4 text-[2.15rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                {description}
              </p>
            ) : null}
            {actions ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
            ) : null}
          </div>
          {aside ? <div className="relative">{aside}</div> : null}
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-teal/40 to-transparent" />
    </section>
  );
}
