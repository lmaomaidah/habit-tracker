import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler, readJson } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes, read JSON
import { findHabits, habitSelect, toHabit } from "@/lib/habits"; // habit helpers: load habits, fields to load, make screen-ready
import { fieldErrors, habitSchema, isId } from "@/lib/validation"; // habit rules, error helper, id checker

const PAGE_SIZE = 10; // how many habits per page

// GET /api/habits?q=read&category=<id>&page=1 -> your own habits, with search, filter and pages
export const GET = handler(async (request) => { // runs when someone visits this address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const params = new URL(request.url).searchParams; // the ?... part of the address
  const q = params.get("q")?.trim() ?? ""; // search text (or empty)
  const category = params.get("category") ?? ""; // category filter (or empty)
  const page = Number(params.get("page") ?? "1"); // page number (1 if not given)
  if (category && !isId(category)) return fail("Unknown category.", 400); // bad category id: send an error
  if (!Number.isInteger(page) || page < 1) return fail("page must be a whole number from 1.", 400); // bad page: send an error

  const rows = await findHabits(user.id, q, category); // load the matching habits
  const habits = rows.map(toHabit).slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE); // make them screen-ready and cut out this page
  return Response.json({ habits, page, total: rows.length }); // send the page, its number, and the total count
}); // end of GET

// POST /api/habits { name, description, categoryId, timesPerWeek } -> add a habit
export const POST = handler(async (request) => { // runs when someone sends data here
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const parsed = habitSchema.safeParse(await readJson(request)); // read and check the sent data
  if (!parsed.success) return fail("Invalid habit.", 400, fieldErrors(parsed.error)); // bad data: send errors

  const category = await prisma.category.findUnique({ where: { id: parsed.data.categoryId } }); // look up the category
  if (!category) return fail("Unknown category.", 400); // doesn't exist: send an error

  const habit = await prisma.habit.create({ data: { ...parsed.data, userId: user.id }, select: habitSelect }); // save the habit for this user
  return Response.json(toHabit(habit), { status: 201 }); // send it back with "201 Created"
}); // end of POST
