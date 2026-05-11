import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  // Redirect non-www to www (canonical domain)
  if (host === "biofor.dev" || host.startsWith("biofor.dev:")) {
    const url = request.nextUrl.clone();
    url.host = "www.biofor.dev";
    return NextResponse.redirect(url, { status: 301 });
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // next-intl: match all pathnames except Next.js internals and static files
    "/((?!_next|_vercel|.*\\..*).*)",
  ],
};
