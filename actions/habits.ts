"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { today } from "@/lib/dates";
import { findOwnHabit } from "@/lib/habits";
import { requireUser } from "@/lib/session";
import { fieldErrors, habitSchema, type FormState } from "@/lib/validation";

// checks the form and that the category exists; returns the clean data or the errors to show
async function readHabitForm(formData: FormData) {
  const parsed = habitSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const category = await prisma.category.findUnique({ where: { id: parsed.data.categoryId } });
  if (!category) return { errors: { categoryId: "Please choose a category." } };
  return { data: parsed.data };
}

export async function createHabit(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const { data, errors } = await readHabitForm(formData);
  if (!data) return { errors };

  await prisma.habit.create({ data: { ...data, userId: user.id } });
  revalidatePath("/dashboard");
  redirect("/dashboard/habits");
}

// the "Add" button under an AI suggestion: same checks as the normal form
export async function addSuggestedHabit(formData: FormData) {
  const user = await requireUser();
  const { data } = await readHabitForm(formData);
  if (!data) return;

  await prisma.habit.create({ data: { ...data, userId: user.id } });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

// habitId is filled in with .bind() on the edit page
export async function updateHabit(habitId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const habit = await findOwnHabit(habitId, user); // someone else's habit counts as not found
  if (!habit) return { message: "Habit not found." };

  const { data, errors } = await readHabitForm(formData);
  if (!data) return { errors };

  await prisma.habit.update({ where: { id: habit.id }, data });
  revalidatePath("/dashboard");
  redirect(`/dashboard/habits/${habit.id}`);
}

export async function deleteHabit(habitId: string) {
  const user = await requireUser();
  const habit = await findOwnHabit(habitId, user); // owner or admin only
  if (!habit) redirect("/dashboard/habits");

  await prisma.habit.delete({ where: { id: habit.id } }); // its check-ins go with it (onDelete: Cascade)
  revalidatePath("/dashboard");
  revalidatePath("/admin/habits");
  redirect(user.role === "ADMIN" && habit.userId !== user.id ? "/admin/habits" : "/dashboard/habits");
}

// tick or untick today for one of your own habits
export async function toggleCheckIn(habitId: string, done: boolean) {
  const user = await requireUser();
  const habit = await findOwnHabit(habitId, user);
  if (!habit || habit.userId !== user.id) return; // even admins only tick their own habits

  const date = today();
  if (done) {
    await prisma.checkIn.upsert({ where: { habitId_date: { habitId, date } }, update: {}, create: { habitId, date } });
  } else {
    await prisma.checkIn.deleteMany({ where: { habitId, date } });
  }
  revalidatePath("/dashboard");
}
