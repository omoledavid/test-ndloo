// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const progress = Number(req.cookies.get("onboarding_progress")?.value || 0);
  const { pathname } = req.nextUrl;

  // define routes
  const authPages = [
    "/login",
    "/createaccount",
    "/verifyEmail",
    "/forgot-password",
    "/reset-password",
  ];
  const dashboardRoot = "/dashboard";
  const onboardingPath = "/dashboard/onboarding";

  // guest protection: block dashboard for unauthenticated users
  if (!token && pathname.startsWith(dashboardRoot)) {
    if (pathname !== "/login") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // block auth pages for logged-in users
  if (token && authPages.includes(pathname)) {
    return NextResponse.redirect(new URL(dashboardRoot, req.url));
  }

  // redirect logged-in users from root → dashboard
  if (token && pathname === "/") {
    return NextResponse.redirect(new URL(dashboardRoot, req.url));
  }

  // onboarding enforcement (only for logged-in users not yet finished)
  if (token && progress < 50 && pathname !== onboardingPath) {
    return NextResponse.redirect(new URL(onboardingPath, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/", // root
    "/dashboard/:path*", // all dashboard routes
    "/login",
    "/createaccount",
    "/verifyEmail",
    "/forgot-password",
    "/reset-password",
  ],
};
