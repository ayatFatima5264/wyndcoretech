import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-brand-navy py-20 text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-teal/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-blue/50 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative text-center">
        <p className="font-display text-[6rem] font-bold leading-none text-white/10 sm:text-[9rem]">
          404
        </p>
        <h1 className="-mt-6 text-3xl leading-tight text-white sm:-mt-10 sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/65">
          The page may have moved, or the address may be incorrect. You can
          return home or continue exploring from the links below.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="teal" size="lg">
            Back to home
            <Icon name="arrowRight" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/services" variant="outlineLight" size="lg">
            Explore services
          </ButtonLink>
          <ButtonLink href="/contact" variant="outlineLight" size="lg">
            Contact us
          </ButtonLink>
        </div>

        <div className="mx-auto mt-10 flex max-w-md flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-white/50">
          <Link href="/about" className="transition-colors hover:text-white">
            About
          </Link>
          <Link href="/blog" className="transition-colors hover:text-white">
            Blog
          </Link>
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms
          </Link>
        </div>
      </div>
    </section>
  );
}
