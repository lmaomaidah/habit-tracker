import { NextResponse } from "next/server"; // tool to continue or redirect a request
import { auth } from "@/auth"; // reads who is logged in
import { homeFor } from "@/lib/session"; // tells us each role's home page

// runs before protected pages load: a first quick check (each page also checks again itself)
export default auth((req) => { // req = the incoming request, with login info attached
  const path = req.nextUrl.pathname; // the page being visited, like "/dashboard"
  const user = req.auth?.user; // the logged-in user, if any

  // logged-in users don't need the login or register page
  if (path === "/login" || path === "/register") { // if visiting login or register
    return user ? NextResponse.redirect(new URL(homeFor(user.role), req.url)) : NextResponse.next(); // logged in: go home, otherwise show the page
  } // end of login/register check

  // every other page here needs a login; remember where they wanted to go
  if (!user) { // if not logged in
    const login = new URL("/login", req.url); // build the login page address
    login.searchParams.set("callbackUrl", path + req.nextUrl.search); // add the page they wanted, so we can come back after
    return NextResponse.redirect(login); // send them to login
  } // end of login check

  if (path.startsWith("/admin") && user.role !== "ADMIN") { // admin pages but not an admin
    return NextResponse.redirect(new URL("/forbidden", req.url)); // send to the forbidden page
  } // end of admin check
  if (path.startsWith("/coach") && user.role !== "COACH" && user.role !== "ADMIN") { // coach pages but not a coach or admin
    return NextResponse.redirect(new URL("/forbidden", req.url)); // send to the forbidden page
  } // end of coach check
  return NextResponse.next(); // all good: show the page
}); // end of proxy

export const config = { // settings for the proxy
  matcher: ["/dashboard/:path*", "/admin/:path*", "/coach/:path*", "/login", "/register"], // which pages this proxy runs on
}; // end of config
