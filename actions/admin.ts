"use server"; // these functions run on the server, but forms can call them directly

import { revalidatePath } from "next/cache"; // tool to refresh a page so it shows new data
import type { Role } from "@prisma/client"; // the list of roles (USER, COACH, ADMIN) from our database
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away
import { categorySchema, fieldErrors, isId, type FormState } from "@/lib/validation"; // form checking rules and helpers

const roles: Role[] = ["USER", "COACH", "ADMIN"]; // every role a user is allowed to have

// change a user's role (only admins can do this)
export async function setRole(userId: string, formData: FormData) { // userId comes from the page, the new role from the dropdown
  const admin = await requireUser(["ADMIN"]); // make sure the person doing this is an admin
  const role = formData.get("role") as Role; // read the role picked in the dropdown
  if (!isId(userId) || !roles.includes(role)) return; // stop if the user id or role is not valid
  if (userId === admin.id) return; // an admin can't change their own role (so they don't lock themselves out)

  await prisma.user.update({ where: { id: userId }, data: { role } }); // save the new role in the database
  revalidatePath("/admin"); // refresh the admin page so it shows the change
} // end of setRole

// add a new category (only admins can do this)
export async function createCategory(_prev: FormState, formData: FormData): Promise<FormState> { // gets the form data, returns errors or a success message
  await requireUser(["ADMIN"]); // make sure the person is an admin
  const parsed = categorySchema.safeParse(Object.fromEntries(formData)); // check the form fields against our rules
  if (!parsed.success) return { errors: fieldErrors(parsed.error) }; // if something is wrong, send the errors back to the form
  if (await prisma.category.findUnique({ where: { name: parsed.data.name } })) { // check if a category with this name already exists
    return { errors: { name: "A category with this name already exists." } }; // if yes, tell the user
  } // end of the duplicate check

  await prisma.category.create({ data: parsed.data }); // save the new category in the database
  revalidatePath("/admin/categories"); // refresh the categories page
  return { message: `Added "${parsed.data.name}".` }; // tell the user it worked
} // end of createCategory

// delete a category, but only if no habits use it (so nobody loses habits by accident)
export async function deleteCategory(categoryId: string) { // categoryId is the category to delete
  await requireUser(["ADMIN"]); // make sure the person is an admin
  if (!isId(categoryId)) return; // stop if the id is not valid
  const inUse = await prisma.habit.count({ where: { categoryId } }); // count how many habits use this category
  if (inUse > 0) return; // if any habit uses it, don't delete

  await prisma.category.delete({ where: { id: categoryId } }); // delete the category from the database
  revalidatePath("/admin/categories"); // refresh the categories page
} // end of deleteCategory
