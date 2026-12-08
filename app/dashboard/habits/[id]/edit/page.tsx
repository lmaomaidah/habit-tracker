import type { Metadata } from "next"; // the type for page title and description
import { notFound } from "next/navigation"; // shows the "page not found" screen
import { updateHabit } from "@/actions/habits"; // the server function that saves habit changes
import HabitForm from "@/components/HabitForm"; // the habit form (used for add and edit)
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { findOwnHabit } from "@/lib/habits"; // finds a habit only if it belongs to this user
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Edit habit", // tab title
  description: "Change a habit's name, category or weekly goal.", // search description
}; // end of metadata

// the page to edit one habit
export default async function EditHabitPage({ params }: PageProps<"/dashboard/habits/[id]/edit">) { // params holds the [id] from the address
  const user = await requireUser(); // must be logged in
  const habit = await findOwnHabit((await params).id, user); // find the habit if it's theirs
  if (!habit) notFound(); // not theirs or missing: show "not found"
  const categories = await prisma.category.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }); // load categories for the dropdown

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Edit habit" subtitle={habit.name} /> {/* page title with the habit's name */}
      <HabitForm categories={categories} action={updateHabit.bind(null, habit.id)} habit={habit} submitLabel="Save changes" /> {/* the form, filled with the current values */}
    </div> // end of page box
  ); // end of what the page shows
} // end of EditHabitPage
