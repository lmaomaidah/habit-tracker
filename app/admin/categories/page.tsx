import type { Metadata } from "next"; // the type for page title and description
import { deleteCategory } from "@/actions/admin"; // the server function that deletes a category
import AdminNav from "@/components/AdminNav"; // the admin tabs (Users, Habits, Categories)
import CategoryForm from "@/components/CategoryForm"; // the form to add a category
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { categoryColors } from "@/lib/colors"; // colour name -> background colour
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Categories", // tab title
  description: "Add and remove habit categories.", // search description
}; // end of metadata

// the admin page for managing categories
export default async function AdminCategoriesPage() { // the page component (async so it can read the database)
  await requireUser(["ADMIN"]); // only admins can see this page
  const categories = await prisma.category.findMany({ // load all categories
    select: { id: true, name: true, color: true, _count: { select: { habits: true } } }, // with how many habits use each
    orderBy: { name: "asc" }, // A to Z
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Categories" subtitle="Users pick one of these for every habit." /> {/* page title */}
      <AdminNav current="categories" /> {/* admin tabs, with Categories highlighted */}

      <div className="grid gap-10 lg:grid-cols-2"> {/* two columns on big screens */}
        <ul className="space-y-2"> {/* list of categories */}
          {categories.map((category) => ( // one row for each category
            <li key={category.id} className={`${categoryColors[category.color]} flex items-center justify-between gap-3 rounded-2xl p-4`}> {/* coloured row */}
              <span className="font-bold">{category.name}</span> {/* category name */}
              {/* a category in use can't be deleted (the server checks too) */}
              {category._count.habits > 0 ? ( // if habits use it
                <span className="text-sm">{category._count.habits} habits</span> // show how many habits use it
              ) : ( // if no habits use it
                <form action={deleteCategory.bind(null, category.id)}> {/* form that deletes this category */}
                  <button className="text-sm font-semibold underline">Delete</button> {/* delete button */}
                </form> // end of delete form
              )} {/* end of in-use check */}
            </li> // end of row
          ))} {/* end of category list loop */}
        </ul> {/* end of list */}
        <section> {/* right column */}
          <h2 className="mb-4 text-2xl font-bold">New category</h2> {/* heading */}
          <CategoryForm /> {/* form to add a category */}
        </section> {/* end of right column */}
      </div> {/* end of columns */}
    </div> // end of page box
  ); // end of what the page shows
} // end of AdminCategoriesPage
