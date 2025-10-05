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
  const dashboardDefault = "/dashboard/matches";

  // // 1. guest protection
  // if (!token) {
  //   if (pathname.startsWith(dashboardRoot)) {
  //     return NextResponse.redirect(new URL("/login", req.url));
  //   }
  //   return NextResponse.next();
  // }

  // // 2. block auth pages for logged-in users
  // if (authPages.includes(pathname)) {
  //   return NextResponse.redirect(new URL(dashboardRoot, req.url));
  // }

  // // 3. redirect logged-in users from root → dashboard
  // if (pathname === "/") {
  //   return NextResponse.redirect(new URL(dashboardDefault, req.url));
  // }

  // if (pathname === dashboardRoot) {
  //   return NextResponse.redirect(new URL(dashboardDefault, req.url));
  // }
  // // 4. onboarding enforcement
  // if (progress > 50 && pathname === onboardingPath) {
  //   return NextResponse.redirect(new URL(dashboardRoot, req.url));
  // }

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
