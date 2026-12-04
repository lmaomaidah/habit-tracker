import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteHabit } from "@/actions/habits";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import CategoryIcon from "@/components/CategoryIcon";
import WeekDots from "@/components/WeekDots";
import { categoryColors } from "@/lib/colors";
import { findOwnHabit, toHabit } from "@/lib/habits";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Habit",
  description: "One habit's streak and weekly goal.",
};

export default async function HabitDetailPage({ params }: PageProps<"/dashboard/habits/[id]">) {
  const user = await requireUser();
  const row = await findOwnHabit((await params).id, user);
  if (!row) notFound(); // missing, or another user's habit: both show the 404 page
  const habit = toHabit(row);

  return (
    <div className="max-w-2xl">
      <div className={`${categoryColors[habit.category.color]} mb-8 rounded-3xl p-6 text-ink sm:p-10`}>
        <div className="mb-10 flex items-start justify-between gap-4">
          <div>
            <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight">{habit.name}</h1>
            <Badge label={habit.category.name} />
          </div>
          <CategoryIcon color={habit.category.color} size="lg" />
        </div>
        <p>
          <span className="text-8xl font-extrabold leading-none">{habit.streak}</span>
          <span className="ml-3 text-xl text-ink">day streak</span>
        </p>
      </div>
      {habit.description && <p className="mb-2 text-lg">{habit.description}</p>}
      <p className="mb-3 text-lg text-ink/70">Goal: {habit.timesPerWeek} times a week</p>
      <div className="mb-8">
        <WeekDots days={habit.timesPerWeek} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button href={`/dashboard/habits/${habit.id}/edit`}>Edit</Button>
        {/* .bind() fills in the habit id; the server action checks ownership again */}
        <form action={deleteHabit.bind(null, habit.id)}>
          <button className="rounded-full border-2 border-error px-5 py-2 font-semibold text-error hover:bg-error hover:text-paper">
            Delete habit
          </button>
        </form>
      </div>
    </div>
  );
}
