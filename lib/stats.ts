import { dayString } from "./dates";

// what we need from each habit row: its goal, colour and the dates it was checked in
type HabitDates = {
  id: string;
  name: string;
  timesPerWeek: number;
  category: { color: string };
  checkIns: { date: string }[];
};

// the last 7 days, oldest first, as "YYYY-MM-DD" strings with a short weekday name
function lastSevenDays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { date: dayString(d), label: d.toLocaleDateString("en-US", { weekday: "short", timeZone: "Asia/Karachi" }) };
  });
}

export function weekStats(rows: HabitDates[]) {
  const days = lastSevenDays();
  const hasCheckIn = (row: HabitDates, date: string) => row.checkIns.some((c) => c.date === date);

  return {
    // how many habits were checked off on each of the last 7 days
    perDay: days.map((day) => ({ ...day, count: rows.filter((row) => hasCheckIn(row, day.date)).length })),
    // for each habit: days done in the last 7 days against its weekly goal
    goals: rows.map((row) => ({
      id: row.id,
      name: row.name,
      color: row.category.color,
      goal: row.timesPerWeek,
      done: days.filter((day) => hasCheckIn(row, day.date)).length,
    })),
  };
}

export type WeekStats = ReturnType<typeof weekStats>;