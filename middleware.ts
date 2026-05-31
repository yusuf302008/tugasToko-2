import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const userCookie = request.cookies.get("user")?.value;
  const pathname = request.nextUrl.pathname;

  // 🔓 PUBLIC
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup")
  ) {
    return NextResponse.next();
  }

  // ❌ belum login
  if (!token || !userCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  let user;
  try {
    user = JSON.parse(userCookie);
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const role = user?.role;

  // 🔐 ADMIN ONLY
  if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard/user", request.url));
  }

  // 🔐 USER ONLY
  if (pathname.startsWith("/dashboard/user") && role !== "user") {
    return NextResponse.redirect(new URL("/dashboard/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};