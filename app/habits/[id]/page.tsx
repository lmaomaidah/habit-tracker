import type { Metadata } from "next";
import CategoryIcon from "@/components/CategoryIcon";
import WeekDots from "@/components/WeekDots";
import { notFound } from "next/navigation";
import { categoryColors, getHabit, habits } from "@/data/habits";
import Badge from "@/components/Badge";
import Button from "@/components/Button";

// build a page for every habit id ahead of time
export function generateStaticParams() {
  return habits.map((habit) => ({ id: habit.id }));
}

// "7" reads better as "every day", and 1 should not say "1 times"
function goalText(timesPerWeek: number): string {
  if (timesPerWeek === 7) return "every day";
  if (timesPerWeek === 1) return "once a week";
  return `${timesPerWeek} times a week`;
}

export async function generateMetadata({ params }: PageProps<"/habits/[id]">): Promise<Metadata> {
  const { id } = await params;
  const habit = getHabit(id);
  return {
    title: habit ? habit.name : "Habit not found",
    description: habit ? habit.description : "This habit does not exist.",
  };
}

export default async function HabitDetailPage({ params }: PageProps<"/habits/[id]">) {
  const { id } = await params;
  const habit = getHabit(id);

  if (!habit) notFound(); // unknown id shows app/not-found.tsx

  return (
    <div className="max-w-2xl">
      <div className={`${categoryColors[habit.category]} mb-8 rounded-3xl p-6 text-ink sm:p-10`}>
        <div className="mb-10 flex items-start justify-between gap-4">
          <div>
            <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight">{habit.name}</h1>
            <Badge label={habit.category} />
          </div>
          <CategoryIcon category={habit.category} size="lg" />
        </div>
        <p>
          <span className="text-8xl font-extrabold leading-none">{habit.streak}</span>
          <span className="ml-3 text-xl text-ink">day streak</span>
        </p>
      </div>
      <p className="mb-2 text-lg">{habit.description}</p>
<<<<<<< HEAD
      <p className="mb-8 text-lg text-ink/70">Goal: {goalText(habit.timesPerWeek)}</p>
=======
      <p className="mb-3 text-lg text-ink/70">Goal: {habit.timesPerWeek} times a week</p>
      <div className="mb-8">
        <WeekDots days={habit.timesPerWeek} />
      </div>
>>>>>>> ce066f8 (clearer progress display)
      <Button href="/habits">Back to habits</Button>
    </div>
  );
}
