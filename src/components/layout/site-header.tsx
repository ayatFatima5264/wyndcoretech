"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { MAIN_NAV, PRODUCTS } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const target = event.target as HTMLElement | null;
        setProductsOpen(false);
        setMobileOpen(false);
        if (target?.closest("#mobile-menu")) {
          menuButtonRef.current?.focus();
        }
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    const onPopState = () => {
      setProductsOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const timer = window.setTimeout(() => {
      mobileNavRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [mobileOpen]);

  const navBeforeProducts = MAIN_NAV.filter(
    (item) => item.label !== "Blog" && item.label !== "Contact Us",
  );
  const navAfterProducts = MAIN_NAV.filter(
    (item) => item.label === "Blog" || item.label === "Contact Us",
  );

  const closeMenus = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  const handleNavClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) {
      closeMenus();
    }
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
      active
        ? "text-brand-blue"
        : "text-brand-grey hover:bg-brand-canvas hover:text-brand-ink",
      active &&
        "after:absolute after:-bottom-0.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-brand-teal after:content-['']",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled || mobileOpen
          ? "border-brand-divider/80 bg-white/90 shadow-[0_1px_20px_-12px_rgba(11,27,61,0.35)] backdrop-blur-md"
          : "border-transparent bg-white/70 backdrop-blur-sm",
      )}
    >
      <div className="container-page flex min-h-16 items-center justify-between gap-4 py-2 sm:py-3 lg:min-h-20">
        <Link
          href="/"
          aria-label="Wyndcore Technologies home"
          onClick={closeMenus}
          className="inline-flex shrink-0 items-center self-center rounded-lg"
        >
          <Logo variant="header" preload />
        </Link>

        <nav
          aria-label="Primary"
          onClick={handleNavClick}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navBeforeProducts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={navLinkClass(isActive(pathname, item.href))}
            >
              {item.label}
            </Link>
          ))}

          <div ref={productsRef} className="relative">
            <button
              type="button"
              onClick={() => setProductsOpen((open) => !open)}
              aria-expanded={productsOpen}
              aria-haspopup="true"
              className={cn(
                navLinkClass(productsOpen),
                "inline-flex items-center gap-1",
              )}
            >
              Products
              <Icon
                name="chevronDown"
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  productsOpen && "rotate-180",
                )}
              />
            </button>

            <div
              className={cn(
                "absolute left-1/2 top-[calc(100%+0.75rem)] w-72 -translate-x-1/2 origin-top rounded-2xl border border-brand-divider bg-white p-2 shadow-card transition-all duration-200",
                productsOpen
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "invisible -translate-y-1 scale-95 opacity-0",
              )}
            >
              <p className="px-3 pb-1 pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-muted">
                Our Products
              </p>
              {PRODUCTS.map((product) =>
                product.href ? (
                  <a
                    key={product.name}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-brand-canvas"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-blue/10 text-brand-blue">
                      <Icon name="sparkles" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-ink">
                        {product.name}
                        <Icon
                          name="arrowUpRight"
                          className="h-3.5 w-3.5 text-brand-muted transition-colors group-hover:text-brand-teal"
                        />
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-brand-grey">
                        {product.description}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div
                    key={product.name}
                    className="flex items-start gap-3 rounded-xl px-3 py-3"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-teal-soft text-brand-blue">
                      <Icon name="rocket" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
                        {product.name}
                        <span className="rounded-full bg-brand-canvas-deep px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-brand-grey">
                          Soon
                        </span>
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-brand-grey">
                        {product.description}
                      </span>
                    </span>
                  </div>
                ),
              )}
              <div className="mt-1 border-t border-brand-divider pt-1">
                <Link
                  href="/#products"
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-canvas"
                >
                  Product ecosystem
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {navAfterProducts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={navLinkClass(isActive(pathname, item.href))}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            href="/#products"
            size="sm"
            onClick={closeMenus}
            className="hidden sm:inline-flex"
          >
            Explore Products
            <Icon name="arrowRight" className="h-4 w-4" />
          </ButtonLink>

          <button
            type="button"
            ref={menuButtonRef}
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-brand-divider text-brand-ink transition-colors hover:bg-brand-canvas lg:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-brand-divider bg-white transition-[max-height,opacity] duration-300 lg:hidden",
          mobileOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav
          aria-label="Mobile"
          ref={mobileNavRef}
          onClick={handleNavClick}
          className="container-page max-h-[85vh] space-y-1 overflow-y-auto py-5"
        >
          {MAIN_NAV.filter((item) => item.label !== "Contact Us").map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors",
                isActive(pathname, item.href)
                  ? "bg-brand-canvas text-brand-blue"
                  : "text-brand-ink hover:bg-brand-canvas",
              )}
            >
              {item.label}
              <Icon name="arrowRight" className="h-4 w-4 text-brand-muted" />
            </Link>
          ))}

          <div className="rounded-xl bg-brand-canvas/70 p-2">
            <p className="px-2 pb-1 pt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-muted">
              Products
            </p>
            {PRODUCTS.map((product) =>
              product.href ? (
                <a
                  key={product.name}
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-semibold text-brand-ink"
                >
                  {product.name}
                  <Icon name="arrowUpRight" className="h-4 w-4 text-brand-teal" />
                </a>
              ) : (
                <div
                  key={product.name}
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm text-brand-grey"
                >
                  {product.name}
                  <span className="rounded-full bg-white px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-brand-muted">
                    Soon
                  </span>
                </div>
              ),
            )}
          </div>

          <Link
            href="/#products"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-base font-semibold text-white"
          >
            Explore Products
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
