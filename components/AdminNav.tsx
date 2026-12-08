import Link from "next/link"; // Next.js link that moves between pages without a full reload

interface AdminNavProps { // what this component needs
  current: "users" | "habits" | "categories"; // which tab is open right now
} // end of props

const tabs = [ // the admin tabs
  { key: "users", href: "/admin", label: "Users" }, // Users tab
  { key: "habits", href: "/admin/habits", label: "All habits" }, // All habits tab
  { key: "categories", href: "/admin/categories", label: "Categories" }, // Categories tab
]; // end of tabs

// tabs at the top of each admin page
export default function AdminNav({ current }: AdminNavProps) { // the component
  return ( // what it shows
    <nav aria-label="Admin" className="mb-8 flex flex-wrap gap-2"> {/* row of tabs, named "Admin" for screen readers */}
      {tabs.map((tab) => ( // one link for each tab
        <Link // the tab link
          key={tab.key} // unique key so React can track it
          href={tab.href} // where it goes
          aria-current={tab.key === current ? "page" : undefined} // tells screen readers which tab is open
          className={`rounded-full px-4 py-1.5 font-medium ${tab.key === current ? "bg-ink text-paper" : "bg-surface"}`} // dark if open, light if not
        > {/* end of link settings */}
          {tab.label} {/* tab text */}
        </Link> // end of link
      ))} {/* end of tab loop */}
    </nav> // end of tabs row
  ); // end of what it shows
} // end of AdminNav
