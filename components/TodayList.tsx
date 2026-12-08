"use client"; // runs in the browser so a tick shows instantly when clicked

import { useState } from "react"; // React tool to remember values that change
import { toggleCheckIn } from "@/actions/habits"; // the server function that saves a tick
import { categoryColors } from "@/lib/colors"; // colour name -> background colour
import type { Habit } from "@/lib/habits"; // the type of a habit
import { roastFor } from "@/lib/roast"; // picks a rude personality from today's ticks

interface TodayListProps { // what this component needs
  habits: Habit[]; // the user's habits
} // end of props

// the "Today" tick-off list with a progress bar
export default function TodayList({ habits }: TodayListProps) { // the component
  // ids of habits done today, starting from what the database says
  const [done, setDone] = useState<string[]>(habits.filter((h) => h.doneToday).map((h) => h.id)); // list of ticked habit ids

  function toggle(id: string) { // runs when a checkbox is clicked
    const nowDone = !done.includes(id); // flip it: ticked becomes unticked and the other way round
    setDone(nowDone ? [...done, id] : done.filter((doneId) => doneId !== id)); // update the screen right away
    toggleCheckIn(id, nowDone); // save it in the database (server function)
  } // end of toggle

  const total = habits.length; // how many habits in total
  const percent = total === 0 ? 0 : Math.round((done.length / total) * 100); // how many are done, as a percent
  const allDone = total > 0 && done.length === total; // true if every habit is ticked

  const roast = roastFor(habits.filter((h) => done.includes(h.id)).map((h) => h.category.color), total); // today's insult, based on what's ticked

  if (total === 0) return <p className="text-ink/70">No habits yet. Add one to start your first streak.</p>; // no habits: show a message instead

  return ( // what it shows
    <div> {/* box that holds everything */}
      {/* progress panel stays on screen while you scroll the list */}
      <div // the progress panel
        className={`${allDone ? "bg-health" : "bg-surface"} sticky top-3 z-10 mb-6 rounded-3xl p-5 backdrop-blur motion-safe:transition-colors motion-safe:duration-500`} // turns green when all done, sticks to the top
      > {/* end of panel settings */}
        <div className="mb-3 flex items-baseline justify-between gap-3"> {/* top line: text and percent */}
          <p className="text-2xl font-bold" aria-live="polite"> {/* progress text (screen readers announce changes) */}
            {allDone ? "All done. Nice work today!" : `${done.length} of ${total} done today`} {/* "All done" or "3 of 5 done today" */}
          </p> {/* end of progress text */}
          <span className="text-lg font-semibold">{percent}%</span> {/* the percent */}
        </div> {/* end of top line */}
        <div // the progress bar track
          role="progressbar" // tells screen readers it's a progress bar
          aria-label="Habits done today" // what screen readers call it
          aria-valuemin={0} // lowest value
          aria-valuemax={total} // highest value
          aria-valuenow={done.length} // current value
          className="h-3 overflow-hidden rounded-full bg-ink/10" // thin grey track
        > {/* end of track settings */}
          <div // the filled part
            className="h-full rounded-full bg-linear-to-r from-learning to-fitness motion-safe:transition-[width] motion-safe:duration-500" // lavender-to-pink colour that slides smoothly
            style={{ width: `${percent}%` }} // width = percent done
          /> {/* end of filled part */}
        </div> {/* end of track */}
      </div> {/* end of panel */}

      {/* the roast card: changes every time you tick or untick something */}
      <div key={roast.title} className="mb-6 rounded-3xl border-2 border-dashed border-ink/30 p-5 motion-safe:animate-pop" aria-live="polite"> {/* dashed card that pops when the roast changes (screen readers read it out) */}
        <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">Your personality today</p> {/* small label */}
        <p className="text-2xl font-extrabold">{roast.title}</p> {/* the rude title */}
        <p className="mt-1 text-ink/80">{roast.line}</p> {/* the insult */}
      </div> {/* end of roast card */}

      <ul className="space-y-2"> {/* the list of habits */}
        {habits.map((habit) => { // for each habit
          const checked = done.includes(habit.id); // true if ticked
          // the saved streak already counts today if it was done; adjust it when ticking or unticking here
          const shownStreak = habit.streak + (checked ? 1 : 0) - (habit.doneToday ? 1 : 0); // the streak to show right now
          // a ticked row fills with its category colour
          const rowStyle = checked ? `${categoryColors[habit.category.color]} text-ink` : "bg-surface"; // colour if ticked, plain if not
          return ( // the row
            <li key={habit.id}> {/* list item */}
              <label className={`${rowStyle} flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-4 transition-colors`}> {/* whole row is clickable */}
                <span className="flex items-center gap-3"> {/* left side: checkbox and name */}
                  <input // the checkbox
                    type="checkbox" // a tick box
                    checked={checked} // ticked or not
                    onChange={() => toggle(habit.id)} // when clicked, tick or untick
                    className="size-6 accent-ink" // big, dark tick
                  /> {/* end of checkbox */}
                  <span className="font-medium">{habit.name}</span> {/* habit name */}
                </span> {/* end of left side */}
                {/* changing the key restarts the "pop" animation */}
                <span // the streak number
                  key={`${habit.id}-${checked}`} // new key on every tick, so the animation plays again
                  className={`${checked ? "motion-safe:animate-pop" : ""} shrink-0 text-2xl font-extrabold`} // pops when ticked
                > {/* end of streak settings */}
                  {shownStreak} {/* the number */}
                </span> {/* end of streak */}
              </label> {/* end of row */}
            </li> // end of item
          ); // end of the row
        })} {/* end of habits loop */}
      </ul> {/* end of list */}
    </div> // end of box
  ); // end of what it shows
} // end of TodayList
