import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "./prisma";

// the logged-in user, read fresh from the database (so a role change by an admin applies at once)
// cache() means several calls in one request only hit the database once
export const getCurrentUser = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) return null;
  return prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true }, // never the password hash
  });
});

// for pages and server actions: send logged-out users to login, wrong roles to /forbidden
export async function requireUser(roles?: string[]) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (roles && !roles.includes(user.role)) redirect("/forbidden");
  return user;
}

// where each role lands after login
export function homeFor(role: string): string {
  if (role === "ADMIN") return "/admin";
  if (role === "COACH") return "/coach";
  return "/dashboard";
}
