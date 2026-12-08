import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler, readJson } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes, read JSON
import { challengeSchema, fieldErrors } from "@/lib/validation"; // challenge rules and error helper

// GET /api/challenges?q=water -> list challenges (anyone can see), with optional search
export const GET = handler(async (request) => { // runs when someone visits this address
  const q = new URL(request.url).searchParams.get("q")?.trim() ?? ""; // read the search text from the address
  const challenges = await prisma.challenge.findMany({ // load challenges
    where: q ? { title: { contains: q, mode: "insensitive" } } : undefined, // if searching, title must contain the text
    select: { id: true, title: true, description: true, durationDays: true, coach: { select: { name: true } }, userIds: true }, // fields to load
    orderBy: { createdAt: "desc" }, // newest first
  }); // end of findMany
  // send how many people joined, not who they are
  return Response.json(challenges.map(({ userIds, ...c }) => ({ ...c, participants: userIds.length }))); // swap the id list for a count
}); // end of GET

// POST /api/challenges { title, description, durationDays } -> make a challenge (coaches and admins)
export const POST = handler(async (request) => { // runs when someone sends data here
  const { user, response } = await apiUser(["COACH", "ADMIN"]); // check the caller is a coach or admin
  if (!user) return response; // if not, send back the error

  const parsed = challengeSchema.safeParse(await readJson(request)); // read and check the sent data
  if (!parsed.success) return fail("Invalid challenge.", 400, fieldErrors(parsed.error)); // bad data: send errors

  const challenge = await prisma.challenge.create({ // save the new challenge
    data: { ...parsed.data, coachId: user.id }, // with this user as the coach
    select: { id: true, title: true, description: true, durationDays: true }, // fields to send back
  }); // end of create
  return Response.json(challenge, { status: 201 }); // send it back with "201 Created"
}); // end of POST
