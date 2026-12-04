import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler, readJson } from "@/lib/api";
import { challengeSchema, fieldErrors } from "@/lib/validation";

// GET /api/challenges?q=water  -> public list
export const GET = handler(async (request) => {
  const q = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  const challenges = await prisma.challenge.findMany({
    where: q ? { title: { contains: q, mode: "insensitive" } } : undefined,
    select: { id: true, title: true, description: true, durationDays: true, coach: { select: { name: true } }, userIds: true },
    orderBy: { createdAt: "desc" },
  });
  // send how many joined, not who
  return Response.json(challenges.map(({ userIds, ...c }) => ({ ...c, participants: userIds.length })));
});

// POST /api/challenges  { title, description, durationDays }  -> coaches and admins
export const POST = handler(async (request) => {
  const { user, response } = await apiUser(["COACH", "ADMIN"]);
  if (!user) return response;

  const parsed = challengeSchema.safeParse(await readJson(request));
  if (!parsed.success) return fail("Invalid challenge.", 400, fieldErrors(parsed.error));

  const challenge = await prisma.challenge.create({
    data: { ...parsed.data, coachId: user.id },
    select: { id: true, title: true, description: true, durationDays: true },
  });
  return Response.json(challenge, { status: 201 });
});
