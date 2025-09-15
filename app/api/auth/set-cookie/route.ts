import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { token, expiry } = await req.json();

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const res = NextResponse.json({ success: true });

  // ✅ Set HttpOnly cookie
  res.cookies.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(expiry), // backend expiry timestamp
    path: "/",
  });

  return res;
}
