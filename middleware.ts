// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const progress = Number(req.cookies.get("onboarding_progress")?.value || 0);
  const { pathname } = req.nextUrl;

  // guest protection
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // block auth pages if logged in
  if (
    token &&
    ["/login", "/createaccount", "/verifyEmail"].includes(pathname)
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // root redirect
  if (token && pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // onboarding enforcement
  if (token && progress < 50 && pathname !== "/dashboard/onboarding") {
    return NextResponse.redirect(new URL("/dashboard/onboarding", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/login",
    "/createaccount",
    "/verifyEmail",
  ],
};
