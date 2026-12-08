"use server"; // these functions run on the server, but forms can call them directly

import { revalidatePath } from "next/cache"; // tool to refresh a page so it shows new data
import { redirect } from "next/navigation"; // sends the user to another page
import { prisma } from "@/lib/prisma"; // our connection to the database
import { today } from "@/lib/dates"; // gives today's date as text, like "2026-12-08"
import { findOwnHabit } from "@/lib/habits"; // finds a habit only if it belongs to this user
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away
import { fieldErrors, habitSchema, type FormState } from "@/lib/validation"; // form checking rules and helpers

// checks the habit form and that the chosen category exists; gives back clean data or errors
async function readHabitForm(formData: FormData) { // formData is what the user typed
  const parsed = habitSchema.safeParse(Object.fromEntries(formData)); // check the fields against our rules
  if (!parsed.success) return { errors: fieldErrors(parsed.error) }; // if something is wrong, return the errors
  const category = await prisma.category.findUnique({ where: { id: parsed.data.categoryId } }); // look up the chosen category
  if (!category) return { errors: { categoryId: "Please choose a category." } }; // if it doesn't exist, return an error
  return { data: parsed.data }; // all good: return the clean data
} // end of readHabitForm

// add a new habit
export async function createHabit(_prev: FormState, formData: FormData): Promise<FormState> { // gets the form, returns errors if any
  const user = await requireUser(); // make sure someone is logged in
  const { data, errors } = await readHabitForm(formData); // check the form
  if (!data) return { errors }; // if the form had problems, show them

  await prisma.habit.create({ data: { ...data, userId: user.id } }); // save the habit for this user
  revalidatePath("/dashboard"); // refresh the dashboard
  redirect("/dashboard/habits"); // go to the "My habits" page
} // end of createHabit

// the "Add" button under an AI suggestion (same checks as the normal form)
export async function addSuggestedHabit(formData: FormData) { // formData holds the suggested habit
  const user = await requireUser(); // make sure someone is logged in
  const { data } = await readHabitForm(formData); // check the data
  if (!data) return; // if something is wrong, do nothing

  await prisma.habit.create({ data: { ...data, userId: user.id } }); // save the habit for this user
  revalidatePath("/dashboard"); // refresh the dashboard
  redirect("/dashboard"); // go to the dashboard
} // end of addSuggestedHabit

// save changes to a habit (habitId is filled in by the edit page)
export async function updateHabit(habitId: string, _prev: FormState, formData: FormData): Promise<FormState> { // gets the habit id and form
  const user = await requireUser(); // make sure someone is logged in
  const habit = await findOwnHabit(habitId, user); // find the habit (someone else's habit counts as "not found")
  if (!habit) return { message: "Habit not found." }; // stop if we can't find it

  const { data, errors } = await readHabitForm(formData); // check the form
  if (!data) return { errors }; // if the form had problems, show them

  await prisma.habit.update({ where: { id: habit.id }, data }); // save the changes
  revalidatePath("/dashboard"); // refresh the dashboard
  redirect(`/dashboard/habits/${habit.id}`); // go to this habit's page
} // end of updateHabit

// delete a habit
export async function deleteHabit(habitId: string) { // habitId is the habit to delete
  const user = await requireUser(); // make sure someone is logged in
  const habit = await findOwnHabit(habitId, user); // find the habit (only the owner or an admin can)
  if (!habit) redirect("/dashboard/habits"); // if not found, go back to the habits list

  await prisma.habit.delete({ where: { id: habit.id } }); // delete it (its check-ins are deleted too)
  revalidatePath("/dashboard"); // refresh the dashboard
  revalidatePath("/admin/habits"); // refresh the admin habits page
  redirect(user.role === "ADMIN" && habit.userId !== user.id ? "/admin/habits" : "/dashboard/habits"); // admins deleting someone else's habit go back to admin, everyone else to their list
} // end of deleteHabit

// tick or untick a habit for today
export async function toggleCheckIn(habitId: string, done: boolean) { // done = true to tick, false to untick
  const user = await requireUser(); // make sure someone is logged in
  const habit = await findOwnHabit(habitId, user); // find the habit
  if (!habit || habit.userId !== user.id) return; // only the owner can tick it (even admins can't tick others')

  const date = today(); // today's date as text
  if (done) { // if ticking
    await prisma.checkIn.upsert({ where: { habitId_date: { habitId, date } }, update: {}, create: { habitId, date } }); // add a check-in for today (skip if already there)
  } else { // if unticking
    await prisma.checkIn.deleteMany({ where: { habitId, date } }); // remove today's check-in
  } // end of if/else
  revalidatePath("/dashboard"); // refresh the dashboard
} // end of toggleCheckIn
