import { NextResponse } from "next/server";

const PUBLIC_PATHS = ["/login", "/api/auth/login", "/api/auth/logout"];
const PROTECTED_PATHS = [
  "/accurate_response",
  "/code-converter",
  "/cover-letter",
  "/dashboard",
  "/onboarding",
  "/email-writing",
  "/generate-roadmap",
  "/improve-text",
  "/text-summarize",
];

export default function middleware(req) {
  const { pathname } = req.nextUrl;
  const isPublic = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  const isProtected = PROTECTED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  const isAuthenticated =
    req.cookies.get("xrecap_admin")?.value === "authenticated";

  if (!isPublic && isProtected && !isAuthenticated) {
    const host = req.headers.get("host") || req.nextUrl.host;
    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const loginUrl = new URL("/login", `${protocol}://${host}`);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
