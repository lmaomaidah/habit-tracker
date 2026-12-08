import { categoryColors } from "@/lib/colors"; // colour name -> background colour
import type { WeekStats } from "@/lib/stats"; // the type of the chart numbers

interface HabitChartsProps { // what this component needs
  stats: WeekStats; // the numbers for the charts
} // end of props

// two charts: ticks per day, and each habit's weekly goal progress
export default function HabitCharts({ stats }: HabitChartsProps) { // the component
  const { perDay, goals } = stats; // pull out the two sets of numbers
  const total = perDay.reduce((sum, day) => sum + day.count, 0); // add up all ticks this week
  const max = Math.max(1, ...perDay.map((day) => day.count)); // the busiest day (at least 1, so we never divide by 0)

  return ( // what it shows
    <div className="mb-10 grid gap-6 lg:grid-cols-2"> {/* two columns on big screens */}
      <section className="rounded-2xl bg-surface p-6"> {/* the bar chart card */}
        <h2 className="text-lg font-bold">Check-ins per day</h2> {/* chart title */}
        <p className="mb-6 text-sm text-ink/70">{total} in the last 7 days</p> {/* total ticks */}
        {/* bar chart: each bar's height compares to the busiest day */}
        <div // the chart area
          role="img" // screen readers treat it as one picture
          aria-label={`Check-ins per day: ${perDay.map((day) => `${day.label} ${day.count}`).join(", ")}`} // the numbers read out loud for screen readers
          className="flex gap-3" // bars side by side
        > {/* end of chart area settings */}
          {perDay.map((day, i) => ( // one bar for each day
            <div key={day.date} className="flex flex-1 flex-col items-center gap-2"> {/* one column: number, bar, day name */}
              <span className="text-sm font-semibold">{day.count}</span> {/* the number above the bar */}
              <div className="flex h-28 w-full items-end"> {/* fixed-height box, bar grows up from the bottom */}
                <div // the bar
                  className={`${i === perDay.length - 1 ? "bg-ink" : "bg-learning"} w-full rounded-t-lg`} // today is dark, other days lavender
                  style={{ height: `${(day.count / max) * 100}%`, minHeight: 4 }} // height as a share of the busiest day (always a little visible)
                /> {/* end of bar */}
              </div> {/* end of bar box */}
              <span className="text-xs text-ink/70">{day.label}</span> {/* day name like "Mon" */}
            </div> // end of column
          ))} {/* end of bars loop */}
        </div> {/* end of chart area */}
      </section> {/* end of bar chart card */}

      <section className="rounded-2xl bg-surface p-6"> {/* the goals card */}
        <h2 className="text-lg font-bold">Weekly goals</h2> {/* card title */}
        <p className="mb-6 text-sm text-ink/70">Days done in the last 7 days, against each habit&apos;s goal</p> {/* explanation */}
        <ul className="max-h-64 space-y-4 overflow-y-auto pr-2" tabIndex={0} aria-label="Weekly goal progress"> {/* list that scrolls if long (tabIndex lets keyboard users scroll it) */}
          {goals.map((habit) => ( // one item for each habit
            <li key={habit.id}> {/* the item */}
              <div className="mb-1 flex justify-between gap-3 text-sm"> {/* name and numbers line */}
                <span className="font-medium">{habit.name}</span> {/* habit name */}
                <span>{habit.done}/{habit.goal}</span> {/* like "3/5" */}
              </div> {/* end of line */}
              <div // the progress bar track
                role="progressbar" // tells screen readers it's a progress bar
                aria-label={`${habit.name}: ${habit.done} of ${habit.goal} days`} // what screen readers say
                aria-valuemin={0} // lowest value
                aria-valuemax={habit.goal} // highest value
                aria-valuenow={Math.min(habit.done, habit.goal)} // current value (never above the goal)
                className="h-2.5 overflow-hidden rounded-full bg-ink/10" // thin grey track
              > {/* end of track settings */}
                <div // the filled part
                  className={`${categoryColors[habit.color]} h-full rounded-full`} // filled with the category colour
                  style={{ width: `${Math.min(100, (habit.done / habit.goal) * 100)}%` }} // width = how much of the goal is done (max 100%)
                /> {/* end of filled part */}
              </div> {/* end of track */}
            </li> // end of item
          ))} {/* end of goals loop */}
        </ul> {/* end of list */}
      </section> {/* end of goals card */}
    </div> // end of columns
  ); // end of what it shows
} // end of HabitCharts
