import { NextResponse, type NextRequest } from "next/server";
import { ARTICLES } from "@/lib/articles";

const validSlugs = new Set(ARTICLES.map((article) => article.slug));

export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!match) return NextResponse.next();

  let slug = match[1];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    return NextResponse.rewrite(new URL("/_not-found", request.url), {
      status: 404,
    });
  }

  if (validSlugs.has(slug)) return NextResponse.next();

  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export const config = {
  matcher: ["/blog/:path*"],
};
