// the pages in the navbar, shared by the server navbar and the client NavLinks
export const links = [
  { href: "/", label: "Home" },
  { href: "/habits", label: "Habits" },
  { href: "/today", label: "Today" },
  { href: "/habits/new", label: "Add habit" },
  { href: "/about", label: "About" },
];

export const linkStyle =
  "rounded-full px-4 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper";
