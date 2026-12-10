import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  formatArticleDate,
  type Article,
} from "@/lib/articles";
import { cn } from "@/lib/cn";

type ArticleCardProps = {
  article: Article;
  featured?: boolean;
  className?: string;
};

export function ArticleCard({
  article,
  featured = false,
  className,
}: ArticleCardProps) {
  return (
    <article
      className={cn(
        "card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-divider bg-white shadow-soft",
        className,
      )}
    >
      <Link
        href={`/blog/${article.slug}`}
        className="relative block overflow-hidden"
        aria-label={article.title}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-brand-canvas-deep",
            featured ? "aspect-[16/9]" : "aspect-[16/10]",
          )}
        >
          <Image
            src={article.cover}
            alt={article.coverAlt}
            fill
            unoptimized
            sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-brand-blue shadow-sm backdrop-blur">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3 text-xs font-medium text-brand-grey">
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span className="h-1 w-1 rounded-full bg-brand-muted" aria-hidden />
          <span>{article.readingMinutes} min read</span>
        </div>

        <h3
          className={cn(
            "mt-3 font-display font-semibold leading-snug text-brand-ink",
            featured ? "text-2xl sm:text-[1.65rem]" : "text-xl",
          )}
        >
          <Link
            href={`/blog/${article.slug}`}
            className="transition-colors group-hover:text-brand-blue"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-grey">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
          >
            Read article
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
