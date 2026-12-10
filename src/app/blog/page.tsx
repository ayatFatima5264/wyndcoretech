import { BlogExplorer } from "@/components/blog/blog-explorer";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { ARTICLES } from "@/lib/articles";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Insights, Ideas & Technology | Wyndcore Blog",
  description:
    "Read practical articles about AI, SaaS, software development, business automation and digital innovation from Wyndcore Technologies.",
  path: "/blog",
  image: "/images/og/blog-ai.png",
  imageAlt: "Wyndcore Technologies blog",
});

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: "Wyndcore Technologies Blog",
  description:
    "Practical articles about software development, artificial intelligence, SaaS products and business automation.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
  blogPost: ARTICLES.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    url: absoluteUrl(`/blog/${article.slug}`),
    datePublished: article.date,
    dateModified: article.updated,
    articleSection: article.category,
    description: article.description,
  })),
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogSchema} />

      <PageHero
        eyebrow="Blog"
        title="Insights, Ideas & Technology"
        description="Explore practical articles about software development, artificial intelligence, SaaS products and business automation. We share ideas to help readers understand emerging technology and make informed digital decisions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <section className="section">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Latest articles</span>
              <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
                Ideas worth thinking through.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-brand-grey">
              Browse by topic or read everything. Each article is written for
              people making practical technology decisions.
            </p>
          </div>

          <BlogExplorer />
        </div>
      </section>

      <CtaBanner
        eyebrow="Keep the conversation going"
        title="Questions about a topic?"
        description={`If something in an article relates to your own work, ${SITE.shortName} is happy to discuss it.`}
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
