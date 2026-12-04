import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string; // if given, the button is a link
  type?: "button" | "submit";
  disabled?: boolean;
}

const style =
  "inline-block rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink disabled:opacity-50";

export default function Button({ children, href, type = "button", disabled }: ButtonProps) {
  if (href) {
    return <Link href={href} className={style}>{children}</Link>;
  }
  return <button type={type} disabled={disabled} className={style}>{children}</button>;
}
