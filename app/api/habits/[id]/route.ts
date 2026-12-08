import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler, readJson } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes, read JSON
import { findOwnHabit, habitSelect, toHabit } from "@/lib/habits"; // habit helpers: find own habit, fields to load, make screen-ready
import { fieldErrors, habitSchema } from "@/lib/validation"; // habit rules and error helper

// someone else's habit gives "404 not found", same as a missing one, so we don't reveal it exists

// GET /api/habits/:id -> get one habit
export const GET = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const habit = await findOwnHabit((await params).id, user); // find the habit if it's theirs
  if (!habit) return fail("Habit not found.", 404); // not found: send an error
  return Response.json(toHabit(habit)); // send the habit with its streak
}); // end of GET

// PATCH /api/habits/:id { name?, description?, categoryId?, timesPerWeek? } -> change some fields
export const PATCH = handler(async (request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const habit = await findOwnHabit((await params).id, user); // find the habit if it's theirs
  if (!habit) return fail("Habit not found.", 404); // not found: send an error

  const parsed = habitSchema.partial().safeParse(await readJson(request)); // check the sent fields (all optional here)
  if (!parsed.success) return fail("Invalid habit.", 400, fieldErrors(parsed.error)); // bad data: send errors
  if (parsed.data.categoryId && !(await prisma.category.findUnique({ where: { id: parsed.data.categoryId } }))) { // new category doesn't exist?
    return fail("Unknown category.", 400); // send an error
  } // end of category check

  const updated = await prisma.habit.update({ where: { id: habit.id }, data: parsed.data, select: habitSelect }); // save the changes
  return Response.json(toHabit(updated)); // send back the updated habit
}); // end of PATCH

// DELETE /api/habits/:id -> delete a habit
export const DELETE = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const habit = await findOwnHabit((await params).id, user); // find the habit if it's theirs
  if (!habit) return fail("Habit not found.", 404); // not found: send an error

  await prisma.habit.delete({ where: { id: habit.id } }); // delete it
  return Response.json({ message: "Habit deleted." }); // tell the caller it worked
}); // end of DELETE
