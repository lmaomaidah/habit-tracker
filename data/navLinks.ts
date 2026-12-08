// gives the menu links: everyone sees the public ones, the rest depend on the user's role
export function linksFor(role?: string) { // role is empty when nobody is logged in
  const links = [ // links everyone can see
    { href: "/", label: "Home" }, // home page
    { href: "/challenges", label: "Challenges" }, // challenges page
    { href: "/about", label: "About" }, // about page
  ]; // end of public links
  if (role) { // if someone is logged in
    links.push({ href: "/dashboard", label: "Today" }, { href: "/dashboard/habits", label: "My habits" }); // add their own pages
  } // end of logged-in links
  if (role === "COACH" || role === "ADMIN") links.push({ href: "/coach", label: "Coach" }); // coaches and admins get the Coach page
  if (role === "ADMIN") links.push({ href: "/admin", label: "Admin" }); // only admins get the Admin page
  return links; // give back the final list
} // end of linksFor

export const linkStyle = // shared look (CSS classes) for the menu links
  "rounded-full px-4 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"; // rounded pill shape, padding, and an outline when using the keyboard
