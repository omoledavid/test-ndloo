import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const progress = Number(req.cookies.get("onboarding_progress")?.value || 0);
  const { pathname } = req.nextUrl;

  console.log("=== Middleware Debug ===");
  console.log("Path:", pathname);
  console.log("Token:", token ? "[present]" : "[absent]");
  console.log("Onboarding Progress:", progress);

  const authPages = [
    "/login",
    "/createaccount",
    "/verifyEmail",
    "/forgot-password",
    "/reset-password",
  ];
  const dashboardRoot = "/dashboard";
  const onboardingPath = "/dashboard/onboarding";

  // 1. guest protection
  if (!token) {
    if (pathname.startsWith(dashboardRoot)) {
      console.log("Redirect → /login (guest trying to access dashboard)");
      return NextResponse.redirect(new URL("/login", req.url));
    }
    console.log("Allow guest request:", pathname);
    return NextResponse.next(); // exit early
  }

  // 2. block auth pages for logged-in users
  if (authPages.includes(pathname)) {
    console.log("Redirect → /dashboard (logged-in user on auth page)");
    return NextResponse.redirect(new URL(dashboardRoot, req.url));
  }

  // 3. redirect logged-in users from root → dashboard
  if (pathname === "/") {
    console.log("Redirect → /dashboard (logged-in user on root)");
    return NextResponse.redirect(new URL(dashboardRoot, req.url));
  }

  // 4. onboarding enforcement
  // pages allowed before onboarding is complete
  const allowedDuringOnboarding = [
    "/dashboard/more",
    "/dashboard/messages", // optional if you want
  ];

  if (progress < 50 && pathname !== onboardingPath) {
    const isAllowed = allowedDuringOnboarding.some((allowed) =>
      pathname.startsWith(allowed)
    );

    if (!isAllowed) {
      console.log("Redirect → onboarding (progress < 50)");
      return NextResponse.redirect(new URL(onboardingPath, req.url));
    }
  }

  console.log("Allow request:", pathname);
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/login",
    "/createaccount",
    "/verifyEmail",
    "/forgot-password",
    "/reset-password",
  ],
};
