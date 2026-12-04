import type { Metadata } from "next";
import ChallengeCard from "@/components/ChallengeCard";
import PageHeader from "@/components/PageHeader";
import { inputStyle } from "@/components/FormField";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Challenges",
  description: "Habit challenges run by our coaches. Join one.",
};

export default async function ChallengesPage({ searchParams }: PageProps<"/challenges">) {
  const { q } = await searchParams;
  const search = typeof q === "string" ? q.trim() : "";

  const challenges = await prisma.challenge.findMany({
    where: search ? { title: { contains: search, mode: "insensitive" } } : undefined,
    select: { id: true, title: true, description: true, durationDays: true, userIds: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Challenges" subtitle="Join a challenge and build a habit together with others." />

      {/* a plain GET form: searching just changes ?q= in the URL, no client code needed */}
      <form className="mb-6 flex max-w-md gap-3">
        <input name="q" type="search" defaultValue={search} placeholder="Search challenges" aria-label="Search challenges" className={inputStyle} />
        <button className="rounded-full bg-ink px-5 font-semibold text-paper">Search</button>
      </form>

      {challenges.length === 0 && <p className="text-ink/70">No challenges match &quot;{search}&quot;.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map(({ userIds, ...challenge }) => (
          <ChallengeCard key={challenge.id} challenge={{ ...challenge, participants: userIds.length }} />
        ))}
      </div>
    </div>
  );
}
