import type { Metadata } from "next"; // the type for page title and description
import { deleteHabit } from "@/actions/habits"; // the server function that deletes a habit
import AdminNav from "@/components/AdminNav"; // the admin tabs (Users, Habits, Categories)
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "All habits", // tab title
  description: "Every user's habits, for moderation.", // search description
}; // end of metadata

// the admin page that lists every user's habits
export default async function AdminHabitsPage() { // the page component (async so it can read the database)
  await requireUser(["ADMIN"]); // only admins can see this page
  const habits = await prisma.habit.findMany({ // load every habit
    select: { id: true, name: true, user: { select: { name: true, email: true } }, category: { select: { name: true } } }, // with owner and category
    orderBy: { createdAt: "desc" }, // newest first
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="All habits" subtitle={`${habits.length} habits across every account.`} /> {/* page title with the total */}
      <AdminNav current="habits" /> {/* admin tabs, with Habits highlighted */}

      <ul className="space-y-2"> {/* list of habits */}
        {habits.map((habit) => ( // one row for each habit
          <li key={habit.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-4"> {/* the row */}
            <div> {/* left side: habit info */}
              <p className="font-bold">{habit.name}</p> {/* habit name */}
              <p className="text-sm text-ink/70">{habit.category.name}, by {habit.user.name} ({habit.user.email})</p> {/* category and owner */}
            </div> {/* end of habit info */}
            <form action={deleteHabit.bind(null, habit.id)}> {/* form that deletes this habit */}
              <button className="text-sm font-semibold text-error underline">Delete</button> {/* delete button */}
            </form> {/* end of delete form */}
          </li> // end of row
        ))} {/* end of habit list loop */}
      </ul> {/* end of list */}
    </div> // end of page box
  ); // end of what the page shows
} // end of AdminHabitsPage
