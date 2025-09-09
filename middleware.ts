import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  // const progress = Number(req.cookies.get("on_boarding_progress")?.value || 0);
  const { pathname } = req.nextUrl;

  // 🚫 Not logged in → redirect to login
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (token && pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  }

  // 🚫 If logged in → block access to login/createaccount/verify-email
  if (
    token &&
    ["/login", "/createaccount", "/verifyEmail"].includes(pathname)
  ) {
    return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  }

  // 🚫 Logged in but onboarding incomplete → force onboarding
  // if (
  //   token &&
  //   progress < 100 &&
  //   !pathname.startsWith("/dashboard/onboarding")
  // ) {
  //   return NextResponse.redirect(new URL("/dashboard/onboarding", req.url));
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
  ],
};
