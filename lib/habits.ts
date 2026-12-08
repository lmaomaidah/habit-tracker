import type { Prisma } from "@prisma/client"; // database types made by Prisma
import { prisma } from "./prisma"; // our connection to the database
import { streak, today } from "./dates"; // date helpers: streak counter and today's date
import { isId } from "./validation"; // checks if an id looks valid

// which habit fields we load from the database (plus its category and check-in dates)
export const habitSelect = { // list of fields to load
  id: true, // the habit's id
  name: true, // the habit's name
  description: true, // the habit's description
  timesPerWeek: true, // how many days a week
  userId: true, // who owns it
  category: { select: { id: true, name: true, color: true } }, // its category's id, name and colour
  checkIns: { select: { date: true } }, // the dates it was done
} as const; // "as const" keeps the exact field names for TypeScript

// the type of a habit loaded with the fields above
type HabitRow = Prisma.HabitGetPayload<{ select: typeof habitSelect }>; // TypeScript works out the shape for us

// turns a database habit into what the screen needs: adds the streak and "done today"
export function toHabit(row: HabitRow) { // row is one habit from the database
  const dates = row.checkIns.map((c) => c.date); // list of dates it was done
  return { // the habit for the screen
    id: row.id, // id
    name: row.name, // name
    description: row.description, // description
    timesPerWeek: row.timesPerWeek, // days per week goal
    userId: row.userId, // owner
    category: row.category, // category
    streak: streak(dates), // days in a row it was done
    doneToday: dates.includes(today()), // true if it was ticked today
  }; // end of habit
} // end of toHabit

export type Habit = ReturnType<typeof toHabit>; // the type of a screen-ready habit

// finds a habit only if this user owns it (admins can see any); otherwise gives null ("not found")
export async function findOwnHabit(id: string, user: { id: string; role: string }) { // id = habit id, user = who is asking
  if (!isId(id)) return null; // bad id: not found
  const habit = await prisma.habit.findUnique({ where: { id }, select: habitSelect }); // load the habit
  if (!habit || (habit.userId !== user.id && user.role !== "ADMIN")) return null; // missing or not theirs: not found
  return habit; // give back the habit
} // end of findOwnHabit

// loads one user's habits, with optional search text and category filter
export function findHabits(userId: string, q = "", categoryId = "") { // q = search text, categoryId = filter
  return prisma.habit.findMany({ // get many habits from the database
    where: { // filters
      userId, // only this user's habits
      name: q ? { contains: q, mode: "insensitive" } : undefined, // if searching, name must contain the text (ignoring capitals)
      categoryId: categoryId || undefined, // if a category is picked, only that category
    }, // end of filters
    select: habitSelect, // which fields to load
    orderBy: { createdAt: "asc" }, // oldest first
  }); // end of findMany
} // end of findHabits
