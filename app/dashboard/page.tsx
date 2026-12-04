import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import TodayList from "@/components/TodayList";
import { findHabits, toHabit } from "@/lib/habits";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Today",
  description: "Check off the habits you did today.",
};

export default async function DashboardPage() {
  const user = await requireUser(); // the proxy checked already; check again here
  const habits = (await findHabits(user.id)).map(toHabit);
  const challenges = await prisma.challenge.findMany({
    where: { userIds: { has: user.id } },
    select: { id: true, title: true, durationDays: true },
  });

  return (
    <div>
      <PageHeader title={`Hi ${user.name}`} subtitle="Tick each habit you did today to grow its streak." />
      <div className="mb-8 flex flex-wrap gap-3">
        <Button href="/dashboard/habits/new">Add a habit</Button>
        <Button href="/dashboard/suggest">Get habit ideas</Button>
      </div>

      <TodayList habits={habits} />

      <h2 className="mb-4 mt-12 text-2xl font-bold">Your challenges</h2>
      {challenges.length === 0 ? (
        <p className="text-ink/70">
          You haven&apos;t joined any. <Link href="/challenges" className="font-semibold underline">Find a challenge</Link>
        </p>
      ) : (
        <ul className="space-y-2">
          {challenges.map((challenge) => (
            <li key={challenge.id}>
              <Link href={`/challenges/${challenge.id}`} className="flex justify-between gap-3 rounded-2xl bg-surface p-4 font-medium">
                {challenge.title}
                <span>{challenge.durationDays} days</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
