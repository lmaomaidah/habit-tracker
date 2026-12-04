import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { homeFor } from "@/lib/session";

// first check only: every page, route handler and server action checks the session again itself
export default auth((req) => {
  const path = req.nextUrl.pathname;
  const user = req.auth?.user;

  // logged-in users don't need the login or register page
  if (path === "/login" || path === "/register") {
    return user ? NextResponse.redirect(new URL(homeFor(user.role), req.url)) : NextResponse.next();
  }

  // everything else in the matcher needs a login; come back here afterwards
  if (!user) {
    const login = new URL("/login", req.url);
    login.searchParams.set("callbackUrl", path + req.nextUrl.search);
    return NextResponse.redirect(login);
  }

  if (path.startsWith("/admin") && user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/forbidden", req.url));
  }
  if (path.startsWith("/coach") && user.role !== "COACH" && user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/forbidden", req.url));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/coach/:path*", "/login", "/register"],
};
