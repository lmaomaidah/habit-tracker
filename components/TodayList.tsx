"use client"; // needs useState to remember which habits are checked off

import { useState } from "react";
import { categoryColors, type Habit } from "@/data/habits";

interface TodayListProps {
  habits: Habit[];
}

export default function TodayList({ habits }: TodayListProps) {
  const [done, setDone] = useState<string[]>([]); // ids of habits done today

  function toggle(id: string) {
    if (done.includes(id)) {
      setDone(done.filter((doneId) => doneId !== id));
    } else {
      setDone([...done, id]);
    }
  }

  const total = habits.length;
  const percent = total === 0 ? 0 : Math.round((done.length / total) * 100);
  const allDone = total > 0 && done.length === total;

  return (
    <div>
      {/* progress panel stays in view while you scroll the list */}
      <div
        className={`${allDone ? "bg-health" : "bg-surface"} sticky top-3 z-10 mb-6 rounded-3xl p-5 backdrop-blur motion-safe:transition-colors motion-safe:duration-500`}
      >
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-2xl font-bold" aria-live="polite">
            {allDone ? "All done. Nice work today!" : `${done.length} of ${total} done today`}
          </p>
          <span className="text-lg font-semibold">{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-label="Habits done today"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done.length}
          className="h-3 overflow-hidden rounded-full bg-ink/10"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-learning to-fitness motion-safe:transition-[width] motion-safe:duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2">
        {habits.map((habit) => {
          const checked = done.includes(habit.id);
          // a checked row fills with its category colour
          const rowStyle = checked ? `${categoryColors[habit.category]} text-ink` : "bg-surface";
          return (
            <li key={habit.id}>
              <label className={`${rowStyle} flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-4 transition-colors`}>
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(habit.id)}
                    className="size-6 accent-ink"
                  />
                  <span className="font-medium">{habit.name}</span>
                </span>
                {/* checking a habit adds one day to its streak; the key restarts the pop animation */}
                <span
                  key={`${habit.id}-${checked}`}
                  className={`${checked ? "motion-safe:animate-pop" : ""} shrink-0 text-2xl font-extrabold`}
                >
                  {habit.streak + (checked ? 1 : 0)}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
