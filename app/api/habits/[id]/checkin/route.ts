import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes
import { today } from "@/lib/dates"; // gives today's date as text
import { isId } from "@/lib/validation"; // checks if an id looks valid

// gives the habit id only if the habit exists and belongs to this user
async function ownHabitId(id: string, userId: string) { // id = habit id, userId = who is asking
  if (!isId(id)) return null; // bad id: not found
  const habit = await prisma.habit.findUnique({ where: { id }, select: { id: true, userId: true } }); // load the habit
  return habit?.userId === userId ? habit.id : null; // theirs: give the id, otherwise null
} // end of ownHabitId

// POST /api/habits/:id/checkin -> mark the habit as done today
export const POST = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const habitId = await ownHabitId((await params).id, user.id); // make sure the habit is theirs
  if (!habitId) return fail("Habit not found.", 404); // not theirs or missing: send an error

  const date = today(); // today's date as text
  await prisma.checkIn.upsert({ // add today's check-in (or do nothing if it's already there)
    where: { habitId_date: { habitId, date } }, // look for this habit + today
    update: {}, // already there: change nothing
    create: { habitId, date }, // not there: create it
  }); // end of upsert
  return Response.json({ habitId, date, done: true }, { status: 201 }); // tell the caller it worked
}); // end of POST

// DELETE /api/habits/:id/checkin -> undo today's check-in
export const DELETE = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const habitId = await ownHabitId((await params).id, user.id); // make sure the habit is theirs
  if (!habitId) return fail("Habit not found.", 404); // not theirs or missing: send an error

  await prisma.checkIn.deleteMany({ where: { habitId, date: today() } }); // remove today's check-in
  return Response.json({ habitId, date: today(), done: false }); // tell the caller it worked
}); // end of DELETE
