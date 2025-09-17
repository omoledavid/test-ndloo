// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const { pathname } = req.nextUrl;

  // --------------------
  // 1. Guest protection
  // --------------------
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // --------------------
  // 2. Block auth pages if already logged in
  // --------------------
  if (
    token &&
    ["/login", "/createaccount", "/verifyEmail"].includes(pathname)
  ) {
    return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  }

  // --------------------
  // 3. Redirect root (/) if logged in
  // --------------------
  if (token && pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  }

  // --------------------
  // 4. Onboarding enforcement
  // --------------------
  if (token) {
    try {
      const res = await fetch(`${API_BASE_URL}/v1/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store", // always fresh
      });

      if (res.ok) {
        const data = await res.json();

        const progress =
          Number(data?.data?.user?.attribute?.on_boarding_progress) || 0;

        // Force onboarding until progress >= 50
        if (progress < 50 && pathname !== "/dashboard/onboarding") {
          return NextResponse.redirect(
            new URL("/dashboard/onboarding", req.url)
          );
        }
      } else {
        // Token invalid → logout
        return NextResponse.redirect(new URL("/login", req.url));
      }
    } catch (err) {
      console.error("Middleware API error:", err);
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // --------------------
  // 5. Continue normally
  // --------------------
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
