import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const DEFAULT_LOCALE = "en";
const LOCALES = ["en", "fr", "de"]; // your supported locales

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignore static files, API routes, etc.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Check if the pathname already starts with a locale
  const pathnameIsMissingLocale = LOCALES.every(
    (locale) => !pathname.startsWith(`/${locale}`)
  );

  // If missing locale, redirect to default locale
  if (pathnameIsMissingLocale) {
    return NextResponse.redirect(new URL(`/${DEFAULT_LOCALE}${pathname}`, req.url));
  }


  // If pathname has locale, do nothing
  return NextResponse.next();
}

// Apply middleware to all routes
export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
