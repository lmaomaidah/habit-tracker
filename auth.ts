import NextAuth from "next-auth"; // the login library we use
import Credentials from "next-auth/providers/credentials"; // lets users log in with email and password
import GitHub from "next-auth/providers/github"; // lets users log in with GitHub
import bcrypt from "bcryptjs"; // library to compare a typed password with the scrambled one we stored
import { prisma } from "@/lib/prisma"; // our connection to the database
import { loginSchema } from "@/lib/validation"; // rules for checking the login form

// set up login and get back the tools we use everywhere: handlers, auth, signIn, signOut
export const { handlers, auth, signIn, signOut } = NextAuth({ // start the login settings
  session: { strategy: "jwt" }, // keep the login info inside a secure cookie
  pages: { signIn: "/login" }, // our own login page
  providers: [ // the ways a user can log in
    GitHub, // log in with GitHub (uses AUTH_GITHUB_ID and AUTH_GITHUB_SECRET from .env)
    Credentials({ // log in with email and password
      async authorize(credentials) { // runs when someone tries to log in
        const parsed = loginSchema.safeParse(credentials); // check the email and password fields
        if (!parsed.success) return null; // bad input: login fails

        const user = await prisma.user.findUnique({ where: { email: parsed.data.email } }); // find the user by email
        if (!user?.password) return null; // no such user, or a GitHub-only account: login fails

        const correct = await bcrypt.compare(parsed.data.password, user.password); // check if the password is right
        return correct ? { id: user.id, name: user.name, email: user.email } : null; // right: log in, wrong: fail
      }, // end of authorize
    }), // end of email/password login
  ], // end of providers
  callbacks: { // extra steps during login
    // runs when the login cookie is made: we save the user's id and role in it
    async jwt({ token, user, account }) { // token = cookie data, user = who logged in, account = how they logged in
      if (account?.provider === "github") { // if they logged in with GitHub
        // first GitHub login creates the account; later logins find it by email
        const email = user?.email; // the email from GitHub
        if (!email) return null; // no public email on GitHub: refuse login
        const dbUser = await prisma.user.upsert({ // find the user, or create them if new
          where: { email }, // look up by email
          update: {}, // if found, change nothing
          create: { email, name: user.name ?? email }, // if new, create with their name (or email if no name)
        }); // end of upsert
        token.sub = dbUser.id; // store our database id in the cookie
      } // end of GitHub part
      if (user) { // right after logging in
        const dbUser = await prisma.user.findUnique({ where: { id: token.sub }, select: { role: true } }); // look up their role
        token.role = dbUser?.role ?? "USER"; // store the role in the cookie
      } // end of role part
      return token; // save the cookie data
    }, // end of jwt
    session({ session, token }) { // runs when the app reads who is logged in
      session.user.id = token.sub!; // copy the id from the cookie
      session.user.role = token.role as string; // copy the role from the cookie
      return session; // give back the session info
    }, // end of session
  }, // end of callbacks
}); // end of NextAuth settings
