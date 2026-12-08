import { prisma } from "@/lib/prisma"; // our connection to the database
import { apiUser, fail, handler } from "@/lib/api"; // API helpers: check caller, send errors, catch crashes
import { isId } from "@/lib/validation"; // checks if an id looks valid

// finds a challenge by id, or gives null if the id is bad or it doesn't exist
async function findChallenge(id: string) { // id = challenge id from the address
  return isId(id) ? prisma.challenge.findUnique({ where: { id }, select: { id: true } }) : null; // look it up only if the id is valid
} // end of findChallenge

// POST /api/challenges/:id/join -> join the challenge
export const POST = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const challenge = await findChallenge((await params).id); // find the challenge
  if (!challenge) return fail("Challenge not found.", 404); // not found: send an error

  await prisma.challenge.update({ where: { id: challenge.id }, data: { participants: { connect: { id: user.id } } } }); // add the user to it
  return Response.json({ joined: true }, { status: 201 }); // tell the caller it worked
}); // end of POST

// DELETE /api/challenges/:id/join -> leave the challenge
export const DELETE = handler(async (_request, { params }) => { // params holds the :id from the address
  const { user, response } = await apiUser(); // check someone is logged in
  if (!user) return response; // if not, send back the error

  const challenge = await findChallenge((await params).id); // find the challenge
  if (!challenge) return fail("Challenge not found.", 404); // not found: send an error

  await prisma.challenge.update({ where: { id: challenge.id }, data: { participants: { disconnect: { id: user.id } } } }); // remove the user from it
  return Response.json({ joined: false }); // tell the caller it worked
}); // end of DELETE
