"use server"; // these functions run on the server, but forms can call them directly

import { revalidatePath } from "next/cache"; // tool to refresh a page so it shows new data
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away
import { challengeSchema, fieldErrors, isId, type FormState } from "@/lib/validation"; // form checking rules and helpers

// join a challenge
export async function joinChallenge(challengeId: string) { // challengeId is the challenge to join
  const user = await requireUser(); // make sure someone is logged in
  if (!isId(challengeId)) return; // stop if the id is not valid
  // add this user to the challenge's list of participants
  await prisma.challenge.update({ where: { id: challengeId }, data: { participants: { connect: { id: user.id } } } }); // save it in the database
  revalidatePath(`/challenges/${challengeId}`); // refresh the challenge page
} // end of joinChallenge

// leave a challenge
export async function leaveChallenge(challengeId: string) { // challengeId is the challenge to leave
  const user = await requireUser(); // make sure someone is logged in
  if (!isId(challengeId)) return; // stop if the id is not valid
  await prisma.challenge.update({ where: { id: challengeId }, data: { participants: { disconnect: { id: user.id } } } }); // remove this user from the participants
  revalidatePath(`/challenges/${challengeId}`); // refresh the challenge page
} // end of leaveChallenge

// make a new challenge (coaches and admins only)
export async function createChallenge(_prev: FormState, formData: FormData): Promise<FormState> { // gets the form, returns errors or a success message
  const user = await requireUser(["COACH", "ADMIN"]); // make sure the person is a coach or admin
  const parsed = challengeSchema.safeParse(Object.fromEntries(formData)); // check the form fields against our rules
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: Object.fromEntries(formData) as Record<string, string> }; // send errors back, plus what they typed so it isn't lost

  await prisma.challenge.create({ data: { ...parsed.data, coachId: user.id } }); // save the challenge with this coach as its owner
  revalidatePath("/coach"); // refresh the coach page
  revalidatePath("/challenges"); // refresh the public challenges page
  return { message: `Created "${parsed.data.title}".` }; // tell the user it worked
} // end of createChallenge

// delete a challenge: coaches can delete their own, admins can delete any
export async function deleteChallenge(challengeId: string) { // challengeId is the challenge to delete
  const user = await requireUser(["COACH", "ADMIN"]); // make sure the person is a coach or admin
  if (!isId(challengeId)) return; // stop if the id is not valid
  const challenge = await prisma.challenge.findUnique({ where: { id: challengeId }, select: { coachId: true } }); // find who made this challenge
  if (!challenge || (challenge.coachId !== user.id && user.role !== "ADMIN")) return; // stop if it doesn't exist or it isn't theirs (unless admin)

  await prisma.challenge.delete({ where: { id: challengeId } }); // delete it from the database
  revalidatePath("/coach"); // refresh the coach page
  revalidatePath("/challenges"); // refresh the public challenges page
} // end of deleteChallenge
