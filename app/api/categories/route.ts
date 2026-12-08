import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler, readJson } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes, read JSON
import { categorySchema, fieldErrors } from "@/lib/validation"; // category rules and error helper

// GET /api/categories -> list all categories (anyone can see)
export const GET = handler(async () => { // runs when someone visits this address
  const categories = await prisma.category.findMany({ select: { id: true, name: true, color: true }, orderBy: { name: "asc" } }); // load categories A to Z
  return Response.json(categories); // send them as JSON
}); // end of GET

// POST /api/categories { name, color } -> add a category (admins only)
export const POST = handler(async (request) => { // runs when someone sends data here
  const { user, response } = await apiUser(["ADMIN"]); // check the caller is an admin
  if (!user) return response; // if not, send back the error

  const parsed = categorySchema.safeParse(await readJson(request)); // read and check the sent data
  if (!parsed.success) return fail("Invalid category.", 400, fieldErrors(parsed.error)); // bad data: send errors
  if (await prisma.category.findUnique({ where: { name: parsed.data.name } })) { // name already taken?
    return fail("A category with this name already exists.", 400); // yes: send an error
  } // end of duplicate check

  const category = await prisma.category.create({ data: parsed.data, select: { id: true, name: true, color: true } }); // save the new category
  return Response.json(category, { status: 201 }); // send it back with "201 Created"
}); // end of POST
