import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("session_token");

  // Protect /dashboard route
  if (pathname.startsWith("/dashboard") && !token) {
    console.log("[proxy] redirect → /login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}