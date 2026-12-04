import type { Metadata } from "next";
import Link from "next/link";
import { deleteChallenge } from "@/actions/challenges";
import ChallengeForm from "@/components/ChallengeForm";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Coach",
  description: "Create challenges and see who joined.",
};

export default async function CoachPage() {
  const user = await requireUser(["COACH", "ADMIN"]);
  // a coach only sees their own challenges, with the names of the people who joined
  const challenges = await prisma.challenge.findMany({
    where: { coachId: user.id },
    select: { id: true, title: true, durationDays: true, participants: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Your challenges" subtitle="Create a challenge, then watch people join it." />

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-bold">New challenge</h2>
          <ChallengeForm />
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Running now</h2>
          {challenges.length === 0 && <p className="text-ink/70">You haven&apos;t created a challenge yet.</p>}
          <ul className="space-y-3">
            {challenges.map((challenge) => (
              <li key={challenge.id} className="rounded-2xl bg-surface p-4">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <Link href={`/challenges/${challenge.id}`} className="font-bold underline">{challenge.title}</Link>
                  <form action={deleteChallenge.bind(null, challenge.id)}>
                    <button className="text-sm font-semibold text-error underline">Delete</button>
                  </form>
                </div>
                <p className="text-sm text-ink/80">
                  {challenge.durationDays} days.{" "}
                  {challenge.participants.length === 0
                    ? "Nobody has joined yet."
                    : `Joined: ${challenge.participants.map((p) => p.name).join(", ")}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
