// turns a date into text like "2026-12-08" using Pakistan time, so "today" matches the user's day
export function dayString(date: Date): string { // date is the date to convert
  return date.toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" }); // "en-CA" gives the YYYY-MM-DD format
} // end of dayString

// today's date as text
export function today(): string { // no input needed
  return dayString(new Date()); // convert right now into text
} // end of today

// counts how many days in a row a habit was done, going back from today
// (if today isn't ticked yet, the streak up to yesterday still counts)
export function streak(checkInDates: string[]): number { // list of dates the habit was done
  const done = new Set(checkInDates); // put the dates in a set so checking is fast
  const day = new Date(); // start at today
  if (!done.has(dayString(day))) day.setDate(day.getDate() - 1); // if today isn't done, start from yesterday

  let count = 0; // the streak starts at 0
  while (done.has(dayString(day))) { // keep going while that day was done
    count++; // add one to the streak
    day.setDate(day.getDate() - 1); // move back one day
  } // end of loop
  return count; // give back the streak
} // end of streak
