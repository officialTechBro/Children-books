import { NextResponse, type NextRequest } from "next/server";

const DEVELOPMENT_SESSION_COOKIE = "childrenbooks.session-token";
const PRODUCTION_SESSION_COOKIE = "__Secure-childrenbooks.session-token";
const MOCK_SESSION_COOKIE = "childrenbooks.mock-session";
const DEVELOPMENT_SCRIPT_POLICY =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "img-src 'self' data: blob: https://images.unsplash.com",
      "font-src 'self' data:",
      DEVELOPMENT_SCRIPT_POLICY,
      "style-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
    ].join("; "),
  );
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export function proxy(request: NextRequest): NextResponse {
  const hasSession =
    request.cookies.has(PRODUCTION_SESSION_COOKIE) ||
    request.cookies.has(DEVELOPMENT_SESSION_COOKIE) ||
    (process.env.NODE_ENV !== "production" && request.cookies.has(MOCK_SESSION_COOKIE));

  if (request.nextUrl.pathname.startsWith("/admin") && !hasSession) {
    const destination = new URL("/login", request.url);
    destination.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return applySecurityHeaders(NextResponse.redirect(destination));
  }

  return applySecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
