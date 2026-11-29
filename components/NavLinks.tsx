"use client"; // needs usePathname to highlight the current page

import Link from "next/link";
import { usePathname } from "next/navigation";
import { links, linkStyle } from "@/data/navLinks";

export default function NavLinks() {
  const pathname = usePathname();

  // the longest matching link wins, so /habits/new highlights "Add habit" and /habits/3 highlights "Habits"
  const current = links
    .filter((link) => (link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0];

  return (
    <div className="flex flex-wrap gap-1">
      {links.map((link) => {
        const active = link.href === current?.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`${linkStyle} ${active ? "bg-paper text-ink" : "hover:bg-paper/15"}`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
