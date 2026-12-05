import { categoryColors } from "@/lib/colors";
import type { WeekStats } from "@/lib/stats";

interface HabitChartsProps {
  stats: WeekStats;
}

export default function HabitCharts({ stats }: HabitChartsProps) {
  const { perDay, goals } = stats;
  const total = perDay.reduce((sum, day) => sum + day.count, 0);
  const max = Math.max(1, ...perDay.map((day) => day.count)); // avoid dividing by 0 when nothing is checked

  return (
    <div className="mb-10 grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl bg-surface p-6">
        <h2 className="text-lg font-bold">Check-ins per day</h2>
        <p className="mb-6 text-sm text-ink/70">{total} in the last 7 days</p>
        {/* bar chart: each bar's height is its share of the busiest day */}
        <div
          role="img"
          aria-label={`Check-ins per day: ${perDay.map((day) => `${day.label} ${day.count}`).join(", ")}`}
          className="flex gap-3"
        >
          {perDay.map((day, i) => (
            <div key={day.date} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-sm font-semibold">{day.count}</span>
              <div className="flex h-28 w-full items-end">
                <div
                  className={`${i === perDay.length - 1 ? "bg-ink" : "bg-learning"} w-full rounded-t-lg`}
                  style={{ height: `${(day.count / max) * 100}%`, minHeight: 4 }}
                />
              </div>
              <span className="text-xs text-ink/70">{day.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-surface p-6">
        <h2 className="text-lg font-bold">Weekly goals</h2>
        <p className="mb-6 text-sm text-ink/70">Days done in the last 7 days, against each habit&apos;s goal</p>
        <ul className="max-h-64 space-y-4 overflow-y-auto pr-2" tabIndex={0} aria-label="Weekly goal progress">
          {goals.map((habit) => (
            <li key={habit.id}>
              <div className="mb-1 flex justify-between gap-3 text-sm">
                <span className="font-medium">{habit.name}</span>
                <span>{habit.done}/{habit.goal}</span>
              </div>
              <div
                role="progressbar"
                aria-label={`${habit.name}: ${habit.done} of ${habit.goal} days`}
                aria-valuemin={0}
                aria-valuemax={habit.goal}
                aria-valuenow={Math.min(habit.done, habit.goal)}
                className="h-2.5 overflow-hidden rounded-full bg-ink/10"
              >
                <div
                  className={`${categoryColors[habit.color]} h-full rounded-full`}
                  style={{ width: `${Math.min(100, (habit.done / habit.goal) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}