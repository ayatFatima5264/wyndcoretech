import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/icons";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: { label: string; href: string };
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className,
  titleAs: Title = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow ? (
          <span
            className={cn(
              "eyebrow",
              tone === "dark" && "text-brand-teal-bright",
            )}
          >
            {eyebrow}
          </span>
        ) : null}
        <Title
          className={cn(
            "mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
            tone === "dark" ? "text-white" : "text-brand-ink",
          )}
        >
          {title}
        </Title>
        {description ? (
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              tone === "dark" ? "text-white/70" : "text-brand-grey",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className={cn(
            "group inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition-colors",
            tone === "dark"
              ? "text-brand-teal-bright hover:text-white"
              : "text-brand-blue hover:text-brand-teal",
          )}
        >
          {action.label}
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      ) : null}
    </div>
  );
}
