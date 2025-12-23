// NOTE:
// This proxy performs a minimal auth check (cookie existence only).
// The same validation is also done at the UI level using getUserBySession.
// The purpose of this proxy is to confirm that proxy-based routing works
// correctly in this project, not to be the source of truth for authentication.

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