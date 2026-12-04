import Link from "next/link";
import { logout } from "@/actions/auth";
import { linksFor, linkStyle } from "@/data/navLinks";
import { getCurrentUser } from "@/lib/session";
import NavLinks from "./NavLinks";
import Sparkle from "./Sparkle";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-3 z-20 px-4 pt-3">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-3xl bg-ink px-5 py-3 text-paper"
      >
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <Sparkle className="size-5 text-fitness" />
          Habit Tracker
        </Link>
        <div className="flex flex-wrap items-center gap-1">
          <NavLinks links={linksFor(user?.role)} />
          {user ? (
            // logout is a server action, so this plain form works without any client code
            <form action={logout}>
              <button className={`${linkStyle} border border-paper/40 hover:bg-paper/15`}>Log out</button>
            </form>
          ) : (
            <>
              <Link href="/login" className={`${linkStyle} hover:bg-paper/15`}>Log in</Link>
              <Link href="/register" className={`${linkStyle} bg-paper text-ink`}>Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
