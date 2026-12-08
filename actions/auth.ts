"use server"; // these functions run on the server, but forms can call them directly

import bcrypt from "bcryptjs"; // library that scrambles (hashes) passwords so we never store the real one
import { AuthError } from "next-auth"; // the error type we get when login fails
import { signIn, signOut } from "@/auth"; // our login and logout functions
import { redirect } from "next/navigation"; // sends the user to another page
import { prisma } from "@/lib/prisma"; // our connection to the database
import { homeFor } from "@/lib/session"; // tells us which page each role should land on
import { fieldErrors, loginSchema, registerSchema, type FormState } from "@/lib/validation"; // form checking rules and helpers

// create a new account
export async function register(_prev: FormState, formData: FormData): Promise<FormState> { // gets the sign-up form, returns errors if any
  const parsed = registerSchema.safeParse(Object.fromEntries(formData)); // check name, email and password against our rules
  if (!parsed.success) return { errors: fieldErrors(parsed.error) }; // if something is wrong, send the errors back
  const { name, email, password } = parsed.data; // pull out the clean values

  if (await prisma.user.findUnique({ where: { email } })) { // check if someone already signed up with this email
    return { errors: { email: "An account with this email already exists." } }; // if yes, tell the user
  } // end of the duplicate check

  // save the user with a scrambled password; new accounts are always normal USERs
  await prisma.user.create({ data: { name, email, password: await bcrypt.hash(password, 10) } }); // add the user to the database
  await signIn("credentials", { email, password, redirectTo: "/dashboard" }); // log them in and go to their dashboard
  return {}; // nothing to show (we already moved to another page)
} // end of register

// log in with email and password
export async function login(_prev: FormState, formData: FormData): Promise<FormState> { // gets the login form, returns an error if any
  const parsed = loginSchema.safeParse(Object.fromEntries(formData)); // check the email and password fields
  if (!parsed.success) return { errors: fieldErrors(parsed.error) }; // if something is wrong, send the errors back

  // the page the user wanted before being sent to login; only allow pages on our own site
  const callbackUrl = String(formData.get("callbackUrl") ?? ""); // read the page they wanted (or empty)
  const safe = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//"); // true only for our own pages, never other websites

  try { // try to log in
    await signIn("credentials", { ...parsed.data, redirect: false }); // check the password and set the login cookie
  } catch (error) { // if login failed
    if (error instanceof AuthError) return { message: "Wrong email or password." }; // wrong details: tell the user
    throw error; // any other problem: let it crash normally
  } // end of try/catch

  // logged in: go to the page they wanted, or their role's home page
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { role: true } }); // look up their role
  redirect(safe ? callbackUrl : homeFor(user?.role ?? "USER")); // send them to the right page
} // end of login

// log in with GitHub
export async function githubLogin(formData: FormData) { // the form only carries the page to come back to
  const callbackUrl = String(formData.get("callbackUrl") ?? ""); // read the page they wanted (or empty)
  const safe = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//"); // true only for our own pages
  // if there's no page to return to, go to /login, which forwards logged-in users to their home page
  await signIn("github", { redirectTo: safe ? callbackUrl : "/login" }); // send them to GitHub to log in
} // end of githubLogin

// log out
export async function logout() { // no input needed
  await signOut({ redirectTo: "/" }); // remove the login cookie and go to the home page
} // end of logout
