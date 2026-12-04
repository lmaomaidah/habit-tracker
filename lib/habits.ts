import type { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import { streak, today } from "./dates";
import { isId } from "./validation";

// the fields we send to pages and the API (with the category and check-in dates for the streak)
export const habitSelect = {
  id: true,
  name: true,
  description: true,
  timesPerWeek: true,
  userId: true,
  category: { select: { id: true, name: true, color: true } },
  checkIns: { select: { date: true } },
} as const;

// a habit row exactly as habitSelect loads it
type HabitRow = Prisma.HabitGetPayload<{ select: typeof habitSelect }>;

// a habit as the UI uses it: streak and "done today" worked out from the check-ins
export function toHabit(row: HabitRow) {
  const dates = row.checkIns.map((c) => c.date);
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    timesPerWeek: row.timesPerWeek,
    userId: row.userId,
    category: row.category,
    streak: streak(dates),
    doneToday: dates.includes(today()),
  };
}

export type Habit = ReturnType<typeof toHabit>;

// a habit only if this user owns it (admins may open any); otherwise null, so the page or API says "not found"
export async function findOwnHabit(id: string, user: { id: string; role: string }) {
  if (!isId(id)) return null;
  const habit = await prisma.habit.findUnique({ where: { id }, select: habitSelect });
  if (!habit || (habit.userId !== user.id && user.role !== "ADMIN")) return null;
  return habit;
}

// one user's habits, with optional search text and category filter
export function findHabits(userId: string, q = "", categoryId = "") {
  return prisma.habit.findMany({
    where: {
      userId,
      name: q ? { contains: q, mode: "insensitive" } : undefined,
      categoryId: categoryId || undefined,
    },
    select: habitSelect,
    orderBy: { createdAt: "asc" },
  });
}
