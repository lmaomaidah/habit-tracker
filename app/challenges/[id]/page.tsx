import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteChallenge, joinChallenge, leaveChallenge } from "@/actions/challenges";
import Button from "@/components/Button";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { isId } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Challenge",
  description: "A habit challenge you can join.",
};

const buttonStyle = "rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink";

export default async function ChallengePage({ params }: PageProps<"/challenges/[id]">) {
  const { id } = await params;
  if (!isId(id)) notFound();

  const challenge = await prisma.challenge.findUnique({
    where: { id },
    select: { id: true, title: true, description: true, durationDays: true, coachId: true, userIds: true, coach: { select: { name: true } } },
  });
  if (!challenge) notFound();

  const user = await getCurrentUser();
  const joined = user ? challenge.userIds.includes(user.id) : false;
  const canDelete = user && (user.id === challenge.coachId || user.role === "ADMIN");

  return (
    <div className="max-w-2xl">
      <div className="mb-8 rounded-3xl bg-surface p-6 sm:p-10">
        <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight">{challenge.title}</h1>
        <p className="mb-6 text-lg">{challenge.description}</p>
        <p className="font-medium">
          {challenge.durationDays} days, run by {challenge.coach.name}. {challenge.userIds.length} joined so far.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {!user && <Button href={`/login?callbackUrl=/challenges/${challenge.id}`}>Log in to join</Button>}
        {user && (
          <form action={(joined ? leaveChallenge : joinChallenge).bind(null, challenge.id)}>
            <button className={buttonStyle}>{joined ? "Leave challenge" : "Join challenge"}</button>
          </form>
        )}
        {/* the button only shows for the owner or an admin, and deleteChallenge checks that again */}
        {canDelete && (
          <form action={deleteChallenge.bind(null, challenge.id)}>
            <button className="rounded-full border-2 border-error px-5 py-2 font-semibold text-error hover:bg-error hover:text-paper">
              Delete challenge
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
