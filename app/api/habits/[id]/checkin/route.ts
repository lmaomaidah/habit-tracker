import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler } from "@/lib/api";
import { today } from "@/lib/dates";
import { isId } from "@/lib/validation";

// the habit id, if it exists and belongs to this user
async function ownHabitId(id: string, userId: string) {
  if (!isId(id)) return null;
  const habit = await prisma.habit.findUnique({ where: { id }, select: { id: true, userId: true } });
  return habit?.userId === userId ? habit.id : null;
}

// POST /api/habits/:id/checkin  -> mark today as done
export const POST = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const habitId = await ownHabitId((await params).id, user.id);
  if (!habitId) return fail("Habit not found.", 404);

  const date = today();
  await prisma.checkIn.upsert({
    where: { habitId_date: { habitId, date } },
    update: {},
    create: { habitId, date },
  });
  return Response.json({ habitId, date, done: true }, { status: 201 });
});

// DELETE /api/habits/:id/checkin  -> undo today's check-in
export const DELETE = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const habitId = await ownHabitId((await params).id, user.id);
  if (!habitId) return fail("Habit not found.", 404);

  await prisma.checkIn.deleteMany({ where: { habitId, date: today() } });
  return Response.json({ habitId, date: today(), done: false });
});
