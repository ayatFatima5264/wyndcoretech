import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArticleBody,
  getTableOfContents,
} from "@/components/blog/article-body";
import { ArticleCard } from "@/components/blog/article-card";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import {
  ARTICLES,
  formatArticleDate,
  getArticle,
  getRelatedArticles,
} from "@/lib/articles";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

function ogImageFor(slug: string) {
  if (slug.includes("automation")) return "/images/og/blog-automation.png";
  if (slug.includes("ai")) return "/images/og/blog-ai.png";
  return "/images/og/blog-saas.png";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/blog/${article.slug}`,
    image: ogImageFor(article.slug),
    imageAlt: article.title,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updated,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const related = getRelatedArticles(article);
  const toc = getTableOfContents(article.blocks);
  const url = absoluteUrl(`/blog/${article.slug}`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: article.title,
    description: article.description,
    url,
    datePublished: article.date,
    dateModified: article.updated,
    articleSection: article.category,
    image: absoluteUrl(ogImageFor(article.slug)),
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <article>
        <header className="relative isolate overflow-hidden bg-brand-navy text-white">
          <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
          <div
            className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-teal/20 blur-3xl"
            aria-hidden
          />
          <div className="container-page relative py-12 sm:py-16">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: article.title },
              ]}
              tone="dark"
              className="mb-6"
            />

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-brand-teal/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-brand-teal-bright">
                {article.category}
              </span>
              <span className="text-xs font-medium text-white/50">
                {article.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-4 max-w-4xl text-[2rem] leading-[1.1] text-white sm:text-4xl lg:text-[3rem]">
              {article.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/65 sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50">
              <span>
                Published{" "}
                <time dateTime={article.date} className="text-white/80">
                  {formatArticleDate(article.date)}
                </time>
              </span>
              {article.updated !== article.date ? (
                <span>
                  Updated{" "}
                  <time dateTime={article.updated} className="text-white/80">
                    {formatArticleDate(article.updated)}
                  </time>
                </span>
              ) : null}
              <span>By {SITE.name}</span>
            </div>
          </div>
        </header>

        <div className="container-page">
          <div className="relative -mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-brand-divider bg-white shadow-card sm:-mt-12">
            <Image
              src={article.cover}
              alt={article.coverAlt}
              fill
              priority
              unoptimized
              sizes="(min-width: 1280px) 1152px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
            <div className="min-w-0">
              <ArticleBody blocks={article.blocks} />

              <div className="mt-10 flex flex-col gap-4 border-t border-brand-divider pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
                >
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  Back to all articles
                </Link>
                <p className="text-xs text-brand-grey">
                  Written and reviewed by {SITE.name}.
                </p>
              </div>
            </div>

            <aside className="h-fit space-y-6 lg:sticky lg:top-28">
              {toc.length > 2 ? (
                <nav
                  aria-label="On this page"
                  className="rounded-2xl border border-brand-divider bg-white p-5 shadow-soft"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                    On this page
                  </p>
                  <ul className="mt-3 space-y-2">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block text-sm leading-snug text-brand-grey transition-colors hover:text-brand-blue"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}

              <div className="rounded-2xl border border-brand-divider bg-brand-navy p-5 text-white shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-teal/15 text-brand-teal-bright">
                  <Icon name="chat" className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-base font-semibold text-white">
                  Have a related question?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  If this topic connects to something you are working on, we
                  would be glad to talk it through.
                </p>
                <ButtonLink
                  href="/contact"
                  variant="teal"
                  size="sm"
                  className="mt-4 w-full"
                >
                  Contact us
                  <Icon name="arrowRight" className="h-4 w-4" />
                </ButtonLink>
              </div>

              <div className="rounded-2xl border border-brand-divider bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                  Explore
                </p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/services"
                      className="text-brand-grey transition-colors hover:text-brand-blue"
                    >
                      Technology capabilities
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="text-brand-grey transition-colors hover:text-brand-blue"
                    >
                      About Wyndcore
                    </Link>
                  </li>
                  <li>
                    <a
                      href={SITE.xelobotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-grey transition-colors hover:text-brand-blue"
                    >
                      Xelobot platform
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="border-t border-brand-divider bg-white">
            <div className="container-page py-14 sm:py-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="eyebrow">Keep reading</span>
                  <h2 className="mt-3 text-2xl sm:text-3xl">Related articles</h2>
                </div>
                <Link
                  href="/blog"
                  className="hidden shrink-0 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal sm:inline-flex sm:items-center sm:gap-2"
                >
                  All articles
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {related.map((item) => (
                  <ArticleCard key={item.slug} article={item} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <CtaBanner />
    </>
  );
}
