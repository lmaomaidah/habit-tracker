// dates are stored as "YYYY-MM-DD" strings in Pakistan time, so "today" matches the user's day
export function dayString(date: Date): string {
  return date.toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
}

export function today(): string {
  return dayString(new Date());
}

// days in a row with a check-in, counting back from today
// (if today isn't checked yet, the streak from yesterday still counts)
export function streak(checkInDates: string[]): number {
  const done = new Set(checkInDates);
  const day = new Date();
  if (!done.has(dayString(day))) day.setDate(day.getDate() - 1);

  let count = 0;
  while (done.has(dayString(day))) {
    count++;
    day.setDate(day.getDate() - 1);
  }
  return count;
}
