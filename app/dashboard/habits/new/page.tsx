import type { Metadata } from "next"; // the type for page title and description
import { createHabit } from "@/actions/habits"; // the server function that saves a new habit
import HabitForm from "@/components/HabitForm"; // the habit form (used for add and edit)
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { prisma } from "@/lib/prisma"; // our connection to the database

export const metadata: Metadata = { // the browser tab title and search description
  title: "Add habit", // tab title
  description: "Add a new habit to track.", // search description
}; // end of metadata

// the page to add a new habit
export default async function NewHabitPage() { // the page component (async so it can read the database)
  const categories = await prisma.category.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }); // load categories for the dropdown

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Add a habit" subtitle="Give it a name, a category and a weekly goal." /> {/* page title */}
      <HabitForm categories={categories} action={createHabit} submitLabel="Add habit" /> {/* the empty habit form */}
    </div> // end of page box
  ); // end of what the page shows
} // end of NewHabitPage
