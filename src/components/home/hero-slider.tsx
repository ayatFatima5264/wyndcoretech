"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  HeroVisualAutomation,
  HeroVisualLayers,
  HeroVisualProduct,
} from "@/components/home/hero-visuals";
import { SITE } from "@/lib/site";

type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string; external?: boolean };
  visual: ReactNode;
};

const slides: Slide[] = [
  {
    eyebrow: "Wyndcore Technologies",
    title: "Technology That Moves Businesses Forward",
    description:
      "We build software products and explore practical AI, automation and digital technology solutions for modern businesses.",
    primary: { label: "Explore Our Services", href: "/services" },
    secondary: { label: "About Wyndcore", href: "/about" },
    visual: <HeroVisualProduct />,
  },
  {
    eyebrow: "Software & Products",
    title: "Software Built for the Real World",
    description:
      "From web applications and internal tools to scalable SaaS products, we design software around real workflows, clear ownership and maintainable foundations.",
    primary: {
      label: "See What We Build",
      href: "/services#software-development",
    },
    secondary: { label: "Our Approach", href: "/about" },
    visual: <HeroVisualLayers />,
  },
  {
    eyebrow: "AI & Automation",
    title: "Practical AI and Automation, Not Hype",
    description:
      "We explore AI and automation where they genuinely help: reducing repetitive work, improving consistency and supporting better decisions with human oversight.",
    primary: {
      label: "Explore AI & Automation",
      href: "/services#ai-automation",
    },
    secondary: { label: "Visit Xelobot", href: SITE.xelobotUrl, external: true },
    visual: <HeroVisualAutomation />,
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    setActive(((next % slides.length) + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const previous = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  }

  function handleTouchStart(event: React.TouchEvent) {
    touchStart.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const delta = end - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) next();
    else previous();
  }

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Wyndcore highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative isolate overflow-hidden bg-brand-navy text-white"
    >
      <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div
        className="absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full bg-brand-teal/25 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-64 -left-40 h-[34rem] w-[34rem] rounded-full bg-brand-blue/60 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute inset-y-0 right-1/4 hidden w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block"
        aria-hidden
      />

      <div className="container-page relative">
        <div className="grid items-center gap-12 py-14 sm:py-16 lg:min-h-[640px] lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:py-20">
          <div>
            <div className="grid">
              {slides.map((slide, index) => {
                const Heading = index === 0 ? "h1" : "h2";
                const isActive = index === active;
                return (
                  <div
                    key={slide.title}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${slides.length}`}
                    aria-hidden={!isActive}
                    inert={!isActive ? true : undefined}
                    className={cn(
                      "col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-4 opacity-0",
                    )}
                  >
                    <span className="eyebrow text-brand-teal-bright">
                      {slide.eyebrow}
                    </span>
                    <Heading
                      className={cn(
                        "mt-4 max-w-2xl text-[2.4rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem]",
                        index === 0 ? "" : "",
                      )}
                    >
                      {slide.title}
                    </Heading>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                      {slide.description}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <ButtonLink
                        href={slide.primary.href}
                        variant="teal"
                        size="lg"
                      >
                        {slide.primary.label}
                        <Icon
                          name="arrowRight"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </ButtonLink>
                      <ButtonLink
                        href={slide.secondary.href}
                        external={slide.secondary.external}
                        variant="outlineLight"
                        size="lg"
                      >
                        {slide.secondary.label}
                      </ButtonLink>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex items-center gap-3">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous slide"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/60 hover:text-white"
              >
                <Icon name="chevronDown" className="h-4 w-4 rotate-90" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/60 hover:text-white"
              >
                <Icon name="chevronDown" className="h-4 w-4 -rotate-90" />
              </button>

              <div className="ml-2 flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                    aria-current={index === active}
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      index === active
                        ? "w-8 bg-brand-teal"
                        : "w-2 bg-white/30 hover:bg-white/60",
                    )}
                  />
                ))}
              </div>

              <span className="ml-auto text-xs font-medium tabular-nums text-white/50">
                <span className="text-white">0{active + 1}</span> / 0
                {slides.length}
              </span>
            </div>

            <p className="sr-only" aria-live="polite">
              Slide {active + 1} of {slides.length}
            </p>
          </div>

          <div className="relative">
            <div className="grid">
              {slides.map((slide, index) => (
                <div
                  key={`visual-${slide.title}`}
                  aria-hidden="true"
                  className={cn(
                    "col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    index === active
                      ? "translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none translate-y-6 scale-[0.97] opacity-0",
                  )}
                >
                  {slide.visual}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative grid gap-3 border-t border-white/10 py-5 sm:grid-cols-3 sm:gap-6">
          {[
            "Software products & platforms",
            "AI & business automation",
            "Digital growth & technology",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-white/60 sm:text-sm"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-teal/15 text-brand-teal-bright">
                <Icon name="check" className="h-3 w-3" />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
