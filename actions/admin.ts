"use server";

import { revalidatePath } from "next/cache";
import type { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { categorySchema, fieldErrors, isId, type FormState } from "@/lib/validation";

const roles: Role[] = ["USER", "COACH", "ADMIN"];

// userId comes from .bind(), the new role from the form's select
export async function setRole(userId: string, formData: FormData) {
  const admin = await requireUser(["ADMIN"]);
  const role = formData.get("role") as Role;
  if (!isId(userId) || !roles.includes(role)) return;
  if (userId === admin.id) return; // an admin can't demote themself and get locked out

  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/admin");
}

export async function createCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser(["ADMIN"]);
  const parsed = categorySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (await prisma.category.findUnique({ where: { name: parsed.data.name } })) {
    return { errors: { name: "A category with this name already exists." } };
  }

  await prisma.category.create({ data: parsed.data });
  revalidatePath("/admin/categories");
  return { message: `Added "${parsed.data.name}".` };
}

// only empty categories can be deleted, so no user loses habits by accident
export async function deleteCategory(categoryId: string) {
  await requireUser(["ADMIN"]);
  if (!isId(categoryId)) return;
  const inUse = await prisma.habit.count({ where: { categoryId } });
  if (inUse > 0) return;

  await prisma.category.delete({ where: { id: categoryId } });
  revalidatePath("/admin/categories");
}
