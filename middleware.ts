import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const { pathname } = req.nextUrl;

  // ✅ If not logged in and trying to access dashboard → go to login
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // ✅ If logged in and trying to access login/signup → go to dashboard
  if (token && (pathname === "/login" || pathname === "/createaccount")) {
    return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/createaccount"],
};
