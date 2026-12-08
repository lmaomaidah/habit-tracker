import Link from "next/link"; // Next.js link that moves between pages without a full reload
import type { ReactNode } from "react"; // the type for anything React can show

interface ButtonProps { // what this component needs
  children: ReactNode; // what's written on the button
  href?: string; // if given, the button is a link to this page
  type?: "button" | "submit"; // "submit" sends a form
  disabled?: boolean; // true to grey it out
} // end of props

const style = // the button's look
  "inline-block rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink disabled:opacity-50"; // dark pill, lavender on hover, faded when disabled

// our main button: a link if it has href, otherwise a real button
export default function Button({ children, href, type = "button", disabled }: ButtonProps) { // the component
  if (href) { // if it should be a link
    return <Link href={href} className={style}>{children}</Link>; // show a link that looks like a button
  } // end of link case
  return <button type={type} disabled={disabled} className={style}>{children}</button>; // otherwise show a real button
} // end of Button
