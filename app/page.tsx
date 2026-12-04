import type { Metadata } from "next";
import Button from "@/components/Button";
import ChallengeCard from "@/components/ChallengeCard";
import Sparkle from "@/components/Sparkle";
import { today } from "@/lib/dates";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Home | Habit Tracker", // the layout's title template skips the home page, so write it out
  description: "Build better habits by checking them off every day.",
};

export default async function HomePage() {
  const user = await getCurrentUser();
  // a server component reads the database directly
  const checkInsToday = await prisma.checkIn.count({ where: { date: today() } });
  const challenges = await prisma.challenge.findMany({
    select: { id: true, title: true, description: true, durationDays: true, userIds: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return (
    <div>
      <section className="mb-16 grid items-center gap-10 py-4 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Build better habits, one day at a time
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/80">
            Pick a few habits, check them off every day and watch your streaks grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {user ? (
              <Button href="/dashboard">Check off today</Button>
            ) : (
              <>
                <Button href="/register">Create an account</Button>
                <Button href="/login">Log in</Button>
              </>
            )}
          </div>
        </div>

        {/* today's check-ins across everyone, shown inside the brand sparkle */}
        <div className="mx-auto w-full max-w-sm">
          <div className="relative aspect-square">
            <Sparkle className="absolute inset-0 size-full text-learning" />
            <Sparkle className="absolute right-2 top-0 size-16 text-fitness" />
            <Sparkle className="absolute bottom-6 left-0 size-11 text-mind" />
            <Sparkle className="absolute left-6 top-10 size-7 text-health" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-ink">
              <span className="text-8xl font-extrabold leading-none">{checkInsToday}</span>
              <span className="mt-1 font-semibold">check-ins today</span>
            </div>
          </div>
        </div>
      </section>

      <h2 className="mb-4 text-2xl font-bold">Join a challenge</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map(({ userIds, ...challenge }) => (
          <ChallengeCard key={challenge.id} challenge={{ ...challenge, participants: userIds.length }} />
        ))}
      </div>
    </div>
  );
}
