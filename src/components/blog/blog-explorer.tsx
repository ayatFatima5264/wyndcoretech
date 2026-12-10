"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/blog/article-card";
import { cn } from "@/lib/cn";
import { ARTICLES, BLOG_CATEGORIES } from "@/lib/articles";

const filters = ["All", ...BLOG_CATEGORIES] as const;

export function BlogExplorer() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(() => {
    if (active === "All") return ARTICLES;
    return ARTICLES.filter((article) => article.category === active);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => {
          const count =
            filter === "All"
              ? ARTICLES.length
              : ARTICLES.filter((article) => article.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={active === filter}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                active === filter
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-brand-divider bg-white text-brand-grey hover:border-brand-teal hover:text-brand-blue",
              )}
            >
              {filter}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[0.62rem] font-semibold",
                  active === filter
                    ? "bg-white/20 text-white"
                    : "bg-brand-canvas text-brand-muted",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-brand-divider bg-white p-10 text-center text-sm text-brand-grey">
          No articles in this category yet. Please check back soon.
        </div>
      ) : null}

      <p className="mt-8 text-xs leading-relaxed text-brand-grey">
        {ARTICLES.length} article{ARTICLES.length === 1 ? "" : "s"} published.
        New insights are added as they are reviewed and ready.
      </p>
    </div>
  );
}
