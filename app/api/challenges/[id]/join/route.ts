import { prisma } from "@/lib/prisma";
import { apiUser, fail, handler } from "@/lib/api";
import { isId } from "@/lib/validation";

async function findChallenge(id: string) {
  return isId(id) ? prisma.challenge.findUnique({ where: { id }, select: { id: true } }) : null;
}

// POST /api/challenges/:id/join  -> join as the logged-in user
export const POST = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const challenge = await findChallenge((await params).id);
  if (!challenge) return fail("Challenge not found.", 404);

  await prisma.challenge.update({ where: { id: challenge.id }, data: { participants: { connect: { id: user.id } } } });
  return Response.json({ joined: true }, { status: 201 });
});

// DELETE /api/challenges/:id/join  -> leave
export const DELETE = handler(async (_request, { params }) => {
  const { user, response } = await apiUser();
  if (!user) return response;

  const challenge = await findChallenge((await params).id);
  if (!challenge) return fail("Challenge not found.", 404);

  await prisma.challenge.update({ where: { id: challenge.id }, data: { participants: { disconnect: { id: user.id } } } });
  return Response.json({ joined: false });
});
