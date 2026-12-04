import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" }, // the session lives in a signed cookie
  pages: { signIn: "/login" },
  providers: [
    GitHub, // reads AUTH_GITHUB_ID and AUTH_GITHUB_SECRET from .env
    Credentials({
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
        if (!user?.password) return null; // no such user, or a GitHub-only account

        const correct = await bcrypt.compare(parsed.data.password, user.password);
        return correct ? { id: user.id, name: user.name, email: user.email } : null;
      },
    }),
  ],
  callbacks: {
    // runs when the session cookie is made: store our database id and role in it
    async jwt({ token, user, account }) {
      if (account?.provider === "github") {
        // first GitHub login creates the account; later logins find it by email
        const email = user?.email;
        if (!email) return null; // GitHub account with no public email: refuse
        const dbUser = await prisma.user.upsert({
          where: { email },
          update: {},
          create: { email, name: user.name ?? email },
        });
        token.sub = dbUser.id;
      }
      if (user) {
        const dbUser = await prisma.user.findUnique({ where: { id: token.sub }, select: { role: true } });
        token.role = dbUser?.role ?? "USER";
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub!;
      session.user.role = token.role as string;
      return session;
    },
  },
});
