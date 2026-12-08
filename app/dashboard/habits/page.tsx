import type { Metadata } from "next"; // the type for page title and description
import Button from "@/components/Button"; // our styled link button
import HabitCharts from "@/components/HabitCharts"; // the weekly charts
import HabitList from "@/components/HabitList"; // the searchable list of habits
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { findHabits, toHabit } from "@/lib/habits"; // load habits, and make them screen-ready
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away
import { weekStats } from "@/lib/stats"; // works out the numbers for the charts

export const metadata: Metadata = { // the browser tab title and search description
  title: "My habits", // tab title
  description: "Your week at a glance, and every habit you track.", // search description
}; // end of metadata

// the "My habits" page: charts and the full list
export default async function HabitsPage() { // the page component (async so it can read the database)
  const user = await requireUser(); // must be logged in
  const rows = await findHabits(user.id); // only this user's habits
  const habits = rows.map(toHabit); // add streaks and "done today"

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="My habits" subtitle="Your last 7 days at a glance, and everything you track." /> {/* page title */}
      {habits.length > 0 && <HabitCharts stats={weekStats(rows)} />} {/* charts, only if they have habits */}
      <div className="mb-6"> {/* holder for the button */}
        <Button href="/dashboard/habits/new">Add a habit</Button> {/* go to the add habit page */}
      </div> {/* end of button holder */}
      <HabitList habits={habits} /> {/* the list of habits */}
    </div> // end of page box
  ); // end of what the page shows
} // end of HabitsPage
