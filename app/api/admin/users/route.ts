import { prisma } from "@/lib/prisma";
import { apiUser, handler } from "@/lib/api";

// GET /api/admin/users  -> admin only; select keeps password hashes out of the response
export const GET = handler(async () => {
  const { user, response } = await apiUser(["ADMIN"]);
  if (!user) return response;

  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: "asc" },
  });
  return Response.json(users);
});
