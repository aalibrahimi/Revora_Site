/**
 * Locale routing. Every page lives under /en or /ar; a request without a
 * locale is sent to the visitor's preferred one (Arabic when their browser
 * asks for it first, English otherwise).
 */
import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/i18n/config";

/**
 * Pick the locale a first-time visitor should land on.
 *
 * @param request  The incoming request, read for its Accept-Language header.
 */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const first = header.split(",")[0]?.trim().toLowerCase() ?? "";
  return first.startsWith("ar") ? "ar" : defaultLocale;
}

/**
 * Redirect locale-less paths to the preferred locale.
 *
 * @param request  The incoming request.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|fonts|.*\\..*).*)"],
};
