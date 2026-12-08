"use client"; // runs in the browser so it can read the current page address

import Link from "next/link"; // Next.js link that moves between pages without a full reload
import { usePathname } from "next/navigation"; // React tool that gives the current page address
import { linkStyle } from "@/data/navLinks"; // shared look for menu links

interface NavLinksProps { // what this component needs
  links: { href: string; label: string }[]; // the links to show
} // end of props

// the menu links, with the current page highlighted
export default function NavLinks({ links }: NavLinksProps) { // the component
  const pathname = usePathname(); // the current page address, like "/dashboard/habits"

  // the longest matching link wins, so /dashboard/habits highlights "My habits" and not "Today"
  const current = links // start with all links
    .filter((link) => (link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`))) // keep links that match the current page
    .sort((a, b) => b.href.length - a.href.length)[0]; // pick the longest one

  return ( // what it shows
    <div className="flex flex-wrap gap-1"> {/* row of links */}
      {links.map((link) => { // for each link
        const active = link.href === current?.href; // true if this is the current page
        return ( // the link
          <Link // a menu link
            key={link.href} // unique key so React can track it
            href={link.href} // where it goes
            aria-current={active ? "page" : undefined} // tells screen readers this is the current page
            className={`${linkStyle} ${active ? "bg-paper text-ink" : "hover:bg-paper/15"}`} // light if current, faint highlight on hover otherwise
          > {/* end of link settings */}
            {link.label} {/* link text */}
          </Link> // end of link
        ); // end of the link
      })} {/* end of links loop */}
    </div> // end of row
  ); // end of what it shows
} // end of NavLinks
