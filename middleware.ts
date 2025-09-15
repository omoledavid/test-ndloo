// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const { pathname } = req.nextUrl;

  // // Not logged in → redirect to login
  // if (!token && pathname.startsWith("/dashboard")) {
  //   return NextResponse.redirect(new URL("/login", req.url));
  // }

  // // Already logged in → block access to login/signup/verify
  // if (
  //   token &&
  //   ["/login", "/createaccount", "/verifyEmail"].includes(pathname)
  // ) {
  //   return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  // }

  // // Redirect root to dashboard if logged in
  // if (token && pathname === "/") {
  //   return NextResponse.redirect(new URL("/dashboard/matches", req.url));
  // }

  // // If logged in → fetch user progress from API
  // if (token) {
  //   try {
  //     const res = await fetch(`${API_BASE_URL}/v1/user/profile`, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //         Accept: "application/json",
  //       },
  //       cache: "no-store", // ensure fresh progress each time
  //     });

  //     if (res.ok) {
  //       const data = await res.json();
  //       const progress =
  //         Number(data?.data?.user?.attribute?.on_boarding_progress) || 0;

  //       console.log("middleware progress", progress);

  //       // If onboarding incomplete → force onboarding page
  //       if (
  //         progress < 50 &&
  //         pathname.startsWith("/dashboard") &&
  //         pathname !== "/dashboard/onboarding"
  //       ) {
  //         return NextResponse.redirect(
  //           new URL("/dashboard/onboarding", req.url)
  //         );
  //       }
  //     } else {
  //       console.error("Failed to fetch user from API:", res.status);
  //       // If token invalid, force logout
  //       return NextResponse.redirect(new URL("/login", req.url));
  //     }
  //   } catch (err) {
  //     console.error("Middleware API error:", err);
  //     return NextResponse.redirect(new URL("/login", req.url));
  //   }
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
