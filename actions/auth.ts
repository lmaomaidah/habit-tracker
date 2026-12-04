"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { homeFor } from "@/lib/session";
import { fieldErrors, loginSchema, registerSchema, type FormState } from "@/lib/validation";

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { name, email, password } = parsed.data;

  if (await prisma.user.findUnique({ where: { email } })) {
    return { errors: { email: "An account with this email already exists." } };
  }

  // only the bcrypt hash is stored; new accounts are always USER (the role's default)
  await prisma.user.create({ data: { name, email, password: await bcrypt.hash(password, 10) } });
  await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  return {};
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  // go back to the page the proxy sent us from; only paths on this site, never "//other-site.com"
  const callbackUrl = String(formData.get("callbackUrl") ?? "");
  const safe = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//");

  try {
    await signIn("credentials", { ...parsed.data, redirect: false }); // sets the session cookie
  } catch (error) {
    if (error instanceof AuthError) return { message: "Wrong email or password." };
    throw error;
  }

  // logged in: back to the page they wanted, or their role's home page
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { role: true } });
  redirect(safe ? callbackUrl : homeFor(user?.role ?? "USER"));
}

export async function githubLogin(formData: FormData) {
  const callbackUrl = String(formData.get("callbackUrl") ?? "");
  const safe = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//");
  // with no callbackUrl GitHub sends us to /login, and the proxy forwards logged-in users to their home page
  await signIn("github", { redirectTo: safe ? callbackUrl : "/login" });
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
