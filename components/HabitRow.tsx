import Link from "next/link"; // Next.js link that moves between pages without a full reload
import { categoryColors, categoryTints } from "@/lib/colors"; // category colours: strong and light versions
import type { Habit } from "@/lib/habits"; // the type of a habit
import CategoryIcon from "./CategoryIcon"; // the category's icon

interface HabitRowProps { // what this component needs
  habit: Habit; // the habit to show
} // end of props

// one line per habit: icon, name and streak (click it to open the habit's page)
export default function HabitRow({ habit }: HabitRowProps) { // the component
  return ( // what it shows
    <Link // the whole row is a link
      href={`/dashboard/habits/${habit.id}`} // goes to the habit's page
      className={`${categoryTints[habit.category.color]} flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`} // light category colour, items in a row, outline for keyboard users
    > {/* end of link settings */}
      <CategoryIcon color={habit.category.color} bubble={categoryColors[habit.category.color]} /> {/* category icon */}
      <span className="min-w-0 flex-1 truncate text-lg font-semibold">{habit.name}</span> {/* habit name (cut with "..." if too long) */}
      <span className="text-right leading-none"> {/* streak on the right */}
        <span className="block text-3xl font-extrabold">{habit.streak}</span> {/* big streak number */}
        <span className="text-xs text-ink/70">day streak</span> {/* small label */}
      </span> {/* end of streak */}
      {/* a small arrow shows the row can be opened */}
      <svg // the arrow drawing
        viewBox="0 0 24 24" // drawing area is 24x24
        fill="none" // not filled in
        stroke="currentColor" // line uses the text colour
        strokeWidth={2} // line thickness
        strokeLinecap="round" // round line ends
        strokeLinejoin="round" // round corners
        aria-hidden="true" // screen readers skip it
        className="size-5 shrink-0 text-ink/40" // small and faded
      > {/* end of drawing settings */}
        <path d="m9 6 6 6-6 6" /> {/* the ">" arrow line */}
      </svg> {/* end of arrow */}
    </Link> // end of row
  ); // end of what it shows
} // end of HabitRow
