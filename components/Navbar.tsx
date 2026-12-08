import Link from "next/link"; // Next.js link that moves between pages without a full reload
import { logout } from "@/actions/auth"; // the server function that logs out
import { linksFor, linkStyle } from "@/data/navLinks"; // the menu links for each role, and their look
import { getCurrentUser } from "@/lib/session"; // gets the logged-in user (or null)
import NavLinks from "./NavLinks"; // the menu links (highlights the current page)
import Sparkle from "./Sparkle"; // the sparkle logo shape

// the menu bar at the top of every page
export default async function Navbar() { // the component (async so it can check who is logged in)
  const user = await getCurrentUser(); // the logged-in user, if any

  return ( // what it shows
    <header className="sticky top-3 z-20 px-4 pt-3"> {/* header that sticks to the top when scrolling */}
      <nav // the menu bar
        aria-label="Main" // named "Main" for screen readers
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-3xl bg-ink px-5 py-3 text-paper" // dark rounded bar, logo left, links right
      > {/* end of menu bar settings */}
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight"> {/* logo link to the home page */}
          <Sparkle className="size-5 text-fitness" /> {/* small pink sparkle */}
          Habit Tracker {/* app name */}
        </Link> {/* end of logo */}
        <div className="flex flex-wrap items-center gap-1"> {/* right side: links and login buttons */}
          <NavLinks links={linksFor(user?.role)} /> {/* the menu links for this user's role */}
          {user ? ( // if logged in
            // logout is a server function, so this simple form works with no browser code
            <form action={logout}> {/* form that logs out */}
              <button className={`${linkStyle} border border-paper/40 hover:bg-paper/15`}>Log out</button> {/* log out button */}
            </form> // end of logout form
          ) : ( // if not logged in
            <> {/* group of two links */}
              <Link href="/login" className={`${linkStyle} hover:bg-paper/15`}>Log in</Link> {/* log in link */}
              <Link href="/register" className={`${linkStyle} bg-paper text-ink`}>Sign up</Link> {/* sign up link (light, stands out) */}
            </> // end of group
          )} {/* end of logged-in check */}
        </div> {/* end of right side */}
      </nav> {/* end of menu bar */}
    </header> // end of header
  ); // end of what it shows
} // end of Navbar
