import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler, readJson } from "@/lib/api";
import { findOwnHabit, habitSelect, toHabit } from "@/lib/habits";
import { fieldErrors, habitSchema } from "@/lib/validation";

// someone else's habit gives 404, the same as a missing one, so other users' ids aren't revealed

// GET /api/habits/:id
export const GET = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const habit = await findOwnHabit((await params).id, user);
  if (!habit) return fail("Habit not found.", 404);
  return Response.json(toHabit(habit));
});

// PATCH /api/habits/:id  { name?, description?, categoryId?, timesPerWeek? }
export const PATCH = handler(async (request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const habit = await findOwnHabit((await params).id, user);
  if (!habit) return fail("Habit not found.", 404);

  const parsed = habitSchema.partial().safeParse(await readJson(request));
  if (!parsed.success) return fail("Invalid habit.", 400, fieldErrors(parsed.error));
  if (parsed.data.categoryId && !(await prisma.category.findUnique({ where: { id: parsed.data.categoryId } }))) {
    return fail("Unknown category.", 400);
  }

  const updated = await prisma.habit.update({ where: { id: habit.id }, data: parsed.data, select: habitSelect });
  return Response.json(toHabit(updated));
});

// DELETE /api/habits/:id
export const DELETE = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const habit = await findOwnHabit((await params).id, user);
  if (!habit) return fail("Habit not found.", 404);

  await prisma.habit.delete({ where: { id: habit.id } });
  return Response.json({ message: "Habit deleted." });
});
