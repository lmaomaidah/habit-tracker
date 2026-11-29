import Link from "next/link";
import { Suspense } from "react";
import { links, linkStyle } from "@/data/navLinks";
import NavLinks from "./NavLinks";
import Sparkle from "./Sparkle";

export default function Navbar() {
  return (
    <header className="sticky top-3 z-20 px-4 pt-3">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-3xl bg-ink px-5 py-3 text-paper sm:rounded-full"
      >
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <Sparkle className="size-5 text-fitness" />
          Habit Tracker
        </Link>
        {/* NavLinks reads the URL, so it sits in Suspense; the fallback is the same links with no highlight */}
        <Suspense
          fallback={
            <div className="flex flex-wrap gap-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className={`${linkStyle} hover:bg-paper/15`}>
                  {link.label}
                </Link>
              ))}
            </div>
          }
        >
          <NavLinks />
        </Suspense>
      </nav>
    </header>
  );
}
