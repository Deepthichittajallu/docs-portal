import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "es", "fr", "de"];
const defaultLocale = "en";

function getLocale(request: NextRequest): string {
    const acceptLanguage = request.headers.get("accept-language");
    if (!acceptLanguage) return defaultLocale;

    // Simple parser: split by comma, then take first part of each language tag
    // e.g. "en-US,en;q=0.9,es;q=0.8" -> ["en-US", "en", "es"]
    const languages = acceptLanguage.split(',')
        .map(lang => lang.split(';')[0].trim())
        .map(lang => lang.split('-')[0].toLowerCase()); // simplify to base language

    for (const lang of languages) {
        if (locales.includes(lang)) {
            return lang;
        }
    }

    return defaultLocale;
}

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip static files and API routes
    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api") ||
        pathname.includes(".")
    ) {
        return;
    }

    // Check if pathname already has a valid locale
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) return;

    // Redirect if no locale found
    const locale = getLocale(request);
    request.nextUrl.pathname = `/${locale}${pathname}`;

    // Preserve search params
    request.nextUrl.search = request.nextUrl.search;

    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    matcher: [
        "/((?!_next|favicon.ico|api|.*\\.).*)",
    ],
};
