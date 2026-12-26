import { NextResponse } from "next/server";

const SESSION_COOKIE = "mj_session";
const PUBLIC_ADMIN = ["/admin/login", "/admin/setup"];

/**
 * Next.js 16 Proxy: optimistic session-cookie redirect for /admin routes.
 * Full cryptographic session & role verification always runs in Server Components,
 * Server Actions, and Route Handlers via lib/auth.js.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const normalized = pathname.replace(/\/+$/, "");

  if (normalized === "/admin" || normalized.startsWith("/admin/")) {
    const isPublicAdmin = PUBLIC_ADMIN.some((p) => normalized === p || normalized.startsWith(p + "/"));
    if (!isPublicAdmin && !request.cookies.has(SESSION_COOKIE)) {
      const loginUrl = new URL("/admin/login/", request.url);
      if (!pathname.startsWith("//") && !pathname.includes("\\")) {
        loginUrl.searchParams.set("next", pathname);
      }
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
