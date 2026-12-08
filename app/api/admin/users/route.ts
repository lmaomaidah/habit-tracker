import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, handler } from "@/lib/api"; // API helpers: check who is calling, catch crashes

// GET /api/admin/users -> list all users (admins only, never sends passwords)
export const GET = handler(async () => { // runs when someone visits this address
  const { user, response } = await apiUser(["ADMIN"]); // check the caller is an admin
  if (!user) return response; // if not, send back the error

  const users = await prisma.user.findMany({ // load all users
    select: { id: true, name: true, email: true, role: true, createdAt: true }, // only these fields (no password)
    orderBy: { createdAt: "asc" }, // oldest first
  }); // end of findMany
  return Response.json(users); // send the list as JSON
}); // end of GET
