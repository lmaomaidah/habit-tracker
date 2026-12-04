"use client"; // needs usePathname to highlight the current page

import Link from "next/link";
import { usePathname } from "next/navigation";
import { linkStyle } from "@/data/navLinks";

interface NavLinksProps {
  links: { href: string; label: string }[];
}

export default function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname();

  // the longest matching link wins, so /dashboard/habits highlights "My habits" and not "Today"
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
