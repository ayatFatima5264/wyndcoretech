import type { Metadata } from "next";
import { SITE, SITE_URL } from "./site";

type PageMetadataArgs = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image = SITE.ogImage,
  imageAlt = title,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataArgs): Metadata {
  const canonical = path === "/" ? "/" : path;
  const absoluteUrl = `${SITE_URL}${canonical === "/" ? "" : canonical}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: SITE.locale,
      url: absoluteUrl,
      siteName: SITE.name,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: [SITE.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
