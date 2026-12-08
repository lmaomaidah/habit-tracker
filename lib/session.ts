import { cache } from "react"; // remembers a result during one page load so we don't repeat work
import { redirect } from "next/navigation"; // sends the user to another page
import { auth } from "@/auth"; // reads who is logged in from the login cookie
import { prisma } from "./prisma"; // our connection to the database

// gets the logged-in user fresh from the database (so role changes by an admin apply right away)
// cache() means if we ask many times in one page load, the database is only asked once
export const getCurrentUser = cache(async () => { // the function, wrapped in cache
  const session = await auth(); // read the login cookie
  if (!session?.user?.id) return null; // nobody logged in
  return prisma.user.findUnique({ // load the user from the database
    where: { id: session.user.id }, // find by id
    select: { id: true, name: true, email: true, role: true }, // only these fields (never the password)
  }); // end of findUnique
}); // end of getCurrentUser

// for pages and actions: not logged in -> login page, wrong role -> "forbidden" page
export async function requireUser(roles?: string[]) { // roles = who is allowed (empty means anyone logged in)
  const user = await getCurrentUser(); // get the logged-in user
  if (!user) redirect("/login"); // not logged in: go to login
  if (roles && !roles.includes(user.role)) redirect("/forbidden"); // wrong role: go to forbidden page
  return user; // allowed: give back the user
} // end of requireUser

// the page each role goes to after logging in
export function homeFor(role: string): string { // role = the user's role
  if (role === "ADMIN") return "/admin"; // admins go to the admin page
  if (role === "COACH") return "/coach"; // coaches go to the coach page
  return "/dashboard"; // everyone else goes to the dashboard
} // end of homeFor
