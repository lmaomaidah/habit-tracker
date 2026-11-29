import type { Metadata } from "next";
import { habits } from "@/data/habits";
import Button from "@/components/Button";
import HabitCard from "@/components/HabitCard";
import Sparkle from "@/components/Sparkle";

export const metadata: Metadata = {
  title: "Home | Habit Tracker", // the layout's title template skips the home page, so write it out
  description: "Build better habits by checking them off every day.",
};

export default function HomePage() {
  const byStreak = [...habits].sort((a, b) => b.streak - a.streak);
  const best = byStreak[0];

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
            <Button href="/today">Check off today</Button>
            <Button href="/habits">Browse habits</Button>
          </div>
        </div>

        {/* the longest streak, shown inside the brand sparkle */}
        <div className="mx-auto w-full max-w-sm">
          <div className="relative aspect-square">
            <Sparkle className="absolute inset-0 size-full text-learning" />
            <Sparkle className="absolute right-2 top-0 size-16 text-fitness" />
            <Sparkle className="absolute bottom-6 left-0 size-11 text-mind" />
            <Sparkle className="absolute left-6 top-10 size-7 text-health" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-ink">
              <span className="text-8xl font-extrabold leading-none">{best.streak}</span>
              <span className="mt-1 font-semibold">day streak</span>
            </div>
          </div>
          <p className="mt-4 text-center font-medium">Longest streak right now: {best.name}</p>
        </div>
      </section>

      <h2 className="mb-4 text-2xl font-bold">More strong streaks</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {byStreak.slice(1, 4).map((habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
}
