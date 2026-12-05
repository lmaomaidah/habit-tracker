import Link from "next/link";
import { categoryColors, categoryTints } from "@/lib/colors";
import type { Habit } from "@/lib/habits";
import CategoryIcon from "./CategoryIcon";

interface HabitRowProps {
  habit: Habit;
}

// one line per habit: icon, name and streak. Everything else is on the habit's own page.
export default function HabitRow({ habit }: HabitRowProps) {
  return (
    <Link
      href={`/dashboard/habits/${habit.id}`}
            className={`${categoryTints[habit.category.color]} flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`
        }
    >
      <CategoryIcon color={habit.category.color} bubble={categoryColors[habit.category.color]} />
      <span className="min-w-0 flex-1 truncate text-lg font-semibold">{habit.name}</span>
      <span className="text-right leading-none">
        <span className="block text-3xl font-extrabold">{habit.streak}</span>
        <span className="text-xs text-ink/70">day streak</span>
      </span>
      {/* a small arrow hints that the row opens something */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5 shrink-0 text-ink/40"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </Link>
  );
}