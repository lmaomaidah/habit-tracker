"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { challengeSchema, fieldErrors, isId, type FormState } from "@/lib/validation";

export async function joinChallenge(challengeId: string) {
  const user = await requireUser();
  if (!isId(challengeId)) return;
  // connect adds the user's id on both sides of the many-to-many
  await prisma.challenge.update({ where: { id: challengeId }, data: { participants: { connect: { id: user.id } } } });
  revalidatePath(`/challenges/${challengeId}`);
}

export async function leaveChallenge(challengeId: string) {
  const user = await requireUser();
  if (!isId(challengeId)) return;
  await prisma.challenge.update({ where: { id: challengeId }, data: { participants: { disconnect: { id: user.id } } } });
  revalidatePath(`/challenges/${challengeId}`);
}

// coaches create challenges (admins can too)
export async function createChallenge(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser(["COACH", "ADMIN"]);
  const parsed = challengeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: Object.fromEntries(formData) as Record<string, string> };

  await prisma.challenge.create({ data: { ...parsed.data, coachId: user.id } });
  revalidatePath("/coach");
  revalidatePath("/challenges");
  return { message: `Created "${parsed.data.title}".` };
}

// a coach may delete only their own challenges; an admin may delete any
export async function deleteChallenge(challengeId: string) {
  const user = await requireUser(["COACH", "ADMIN"]);
  if (!isId(challengeId)) return;
  const challenge = await prisma.challenge.findUnique({ where: { id: challengeId }, select: { coachId: true } });
  if (!challenge || (challenge.coachId !== user.id && user.role !== "ADMIN")) return;

  await prisma.challenge.delete({ where: { id: challengeId } });
  revalidatePath("/coach");
  revalidatePath("/challenges");
}
