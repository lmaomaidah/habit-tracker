import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler, readJson } from "@/lib/api";
import { findHabits, habitSelect, toHabit } from "@/lib/habits";
import { fieldErrors, habitSchema, isId } from "@/lib/validation";

const PAGE_SIZE = 10;

// GET /api/habits?q=read&category=<id>&page=1  -> your own habits
export const GET = handler(async (request) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const params = new URL(request.url).searchParams;
  const q = params.get("q")?.trim() ?? "";
  const category = params.get("category") ?? "";
  const page = Number(params.get("page") ?? "1");
  if (category && !isId(category)) return fail("Unknown category.", 400);
  if (!Number.isInteger(page) || page < 1) return fail("page must be a whole number from 1.", 400);

  const rows = await findHabits(user.id, q, category);
  const habits = rows.map(toHabit).slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return Response.json({ habits, page, total: rows.length });
});

// POST /api/habits  { name, description, categoryId, timesPerWeek }
export const POST = handler(async (request) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const parsed = habitSchema.safeParse(await readJson(request));
  if (!parsed.success) return fail("Invalid habit.", 400, fieldErrors(parsed.error));

  const category = await prisma.category.findUnique({ where: { id: parsed.data.categoryId } });
  if (!category) return fail("Unknown category.", 400);

  const habit = await prisma.habit.create({ data: { ...parsed.data, userId: user.id }, select: habitSelect });
  return Response.json(toHabit(habit), { status: 201 });
});
