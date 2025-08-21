import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  exp: number; // expiry timestamp
  iat?: number;
  sub?: string;
  email?: string;
  [key: string]: unknown;
}

export function middleware(request: NextRequest) {
  // ✅ read correct cookie name
  const token = request.cookies.get("auth_token")?.value;
  const { pathname } = request.nextUrl;

  // const protectedRoutes = ["/dashboard"];
  let isAuthenticated = false;

  if (token) {
    try {
      const decoded: DecodedToken = jwtDecode(token);

      // Check expiry
      const now = Date.now() / 1000; // in seconds
      if (decoded.exp && decoded.exp > now) {
        isAuthenticated = true;
      }
    } catch (err) {
      console.error("Invalid token:", err);
      isAuthenticated = false;
    }
  }

  // ✅ Protect dashboard routes
  // if (
  //   protectedRoutes.some((route) => pathname.startsWith(route)) &&
  //   !isAuthenticated
  // ) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }

  // ✅ Prevent logged-in users from visiting auth pages
  if (
    (pathname === "/login" || pathname === "/createaccount") &&
    isAuthenticated
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/createaccount"],
};
