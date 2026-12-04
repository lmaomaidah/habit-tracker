import Link from "next/link";

interface AdminNavProps {
  current: "users" | "habits" | "categories";
}

const tabs = [
  { key: "users", href: "/admin", label: "Users" },
  { key: "habits", href: "/admin/habits", label: "All habits" },
  { key: "categories", href: "/admin/categories", label: "Categories" },
];

// tabs at the top of each admin page
export default function AdminNav({ current }: AdminNavProps) {
  return (
    <nav aria-label="Admin" className="mb-8 flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          aria-current={tab.key === current ? "page" : undefined}
          className={`rounded-full px-4 py-1.5 font-medium ${tab.key === current ? "bg-ink text-paper" : "bg-surface"}`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
