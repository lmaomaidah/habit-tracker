import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler, readJson } from "@/lib/api";
import { categorySchema, fieldErrors } from "@/lib/validation";

// GET /api/categories  -> public
export const GET = handler(async () => {
  const categories = await prisma.category.findMany({ select: { id: true, name: true, color: true }, orderBy: { name: "asc" } });
  return Response.json(categories);
});

// POST /api/categories  { name, color }  -> admin only
export const POST = handler(async (request) => {
  const { user, response } = await apiUser(["ADMIN"]);
  if (!user) return response;

  const parsed = categorySchema.safeParse(await readJson(request));
  if (!parsed.success) return fail("Invalid category.", 400, fieldErrors(parsed.error));
  if (await prisma.category.findUnique({ where: { name: parsed.data.name } })) {
    return fail("A category with this name already exists.", 400);
  }

  const category = await prisma.category.create({ data: parsed.data, select: { id: true, name: true, color: true } });
  return Response.json(category, { status: 201 });
});
