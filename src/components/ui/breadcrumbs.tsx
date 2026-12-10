import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
  includeSchema?: boolean;
};

export function Breadcrumbs({
  items,
  tone = "light",
  className,
  includeSchema = true,
}: BreadcrumbsProps) {
  const schema =
    includeSchema && items.length > 1
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: absoluteUrl(item.href) } : {}),
          })),
        }
      : null;

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <nav aria-label="Breadcrumb" className={className}>
        <ol
          className={cn(
            "flex flex-wrap items-center gap-2 text-xs font-medium sm:text-sm",
            tone === "dark" ? "text-white/60" : "text-brand-grey",
          )}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 ? (
                  <Icon
                    name="chevronDown"
                    className="h-3.5 w-3.5 -rotate-90 opacity-60"
                  />
                ) : null}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors",
                      tone === "dark"
                        ? "hover:text-white"
                        : "hover:text-brand-blue",
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      tone === "dark" ? "text-white/90" : "text-brand-ink",
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
