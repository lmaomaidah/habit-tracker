// navbar links: everyone sees the public ones, the rest depend on the logged-in user's role
export function linksFor(role?: string) {
  const links = [
    { href: "/", label: "Home" },
    { href: "/challenges", label: "Challenges" },
    { href: "/about", label: "About" },
  ];
  if (role) {
    links.push({ href: "/dashboard", label: "Today" }, { href: "/dashboard/habits", label: "My habits" });
  }
  if (role === "COACH" || role === "ADMIN") links.push({ href: "/coach", label: "Coach" });
  if (role === "ADMIN") links.push({ href: "/admin", label: "Admin" });
  return links;
}

export const linkStyle =
  "rounded-full px-4 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper";
