import { dayString } from "./dates"; // turns a date into "YYYY-MM-DD" text

// what we need from each habit to make the charts
type HabitDates = { // the shape of one habit
  id: string; // habit id
  name: string; // habit name
  timesPerWeek: number; // weekly goal
  category: { color: string }; // category colour
  checkIns: { date: string }[]; // dates it was done
}; // end of HabitDates

// the last 7 days, oldest first, each with its date text and a short day name like "Mon"
function lastSevenDays() { // no input needed
  return Array.from({ length: 7 }, (_, i) => { // make a list of 7 items
    const d = new Date(); // start from today
    d.setDate(d.getDate() - (6 - i)); // go back so the first item is 6 days ago
    return { date: dayString(d), label: d.toLocaleDateString("en-US", { weekday: "short", timeZone: "Asia/Karachi" }) }; // the date text and day name
  }); // end of list
} // end of lastSevenDays

// works out the numbers for the weekly charts
export function weekStats(rows: HabitDates[]) { // rows = the user's habits
  const days = lastSevenDays(); // the last 7 days
  const hasCheckIn = (row: HabitDates, date: string) => row.checkIns.some((c) => c.date === date); // true if a habit was done on a date

  return { // the chart data
    // how many habits were done on each of the last 7 days
    perDay: days.map((day) => ({ ...day, count: rows.filter((row) => hasCheckIn(row, day.date)).length })), // one number per day
    // for each habit: how many days it was done this week vs its goal
    goals: rows.map((row) => ({ // one item per habit
      id: row.id, // habit id
      name: row.name, // habit name
      color: row.category.color, // category colour
      goal: row.timesPerWeek, // weekly goal
      done: days.filter((day) => hasCheckIn(row, day.date)).length, // days done in the last 7 days
    })), // end of goals
  }; // end of chart data
} // end of weekStats

export type WeekStats = ReturnType<typeof weekStats>; // the type of the chart data
