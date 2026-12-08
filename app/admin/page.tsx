import type { Metadata } from "next"; // the type for page title and description
import { setRole } from "@/actions/admin"; // the server function that changes a user's role
import AdminNav from "@/components/AdminNav"; // the admin tabs (Users, Habits, Categories)
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Admin", // tab title
  description: "Manage users and their roles.", // search description
}; // end of metadata

// the main admin page: list of users and their roles
export default async function AdminPage() { // the page component (async so it can read the database)
  const admin = await requireUser(["ADMIN"]); // only admins (the proxy checked already, we check again)
  const users = await prisma.user.findMany({ // load all users
    select: { id: true, name: true, email: true, role: true, _count: { select: { habits: true } } }, // with how many habits each has
    orderBy: { createdAt: "asc" }, // oldest first
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Admin" subtitle={`${users.length} accounts. Change a role and press Save.`} /> {/* page title with the total */}
      <AdminNav current="users" /> {/* admin tabs, with Users highlighted */}

      <ul className="space-y-2"> {/* list of users */}
        {users.map((user) => ( // one row for each user
          <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-4"> {/* the row */}
            <div> {/* left side: user info */}
              <p className="font-bold">{user.name}</p> {/* user's name */}
              <p className="text-sm text-ink/70">{user.email}, {user._count.habits} habits</p> {/* email and habit count */}
            </div> {/* end of user info */}
            {user.id === admin.id ? ( // if this row is the admin looking at the page
              <span className="font-semibold">ADMIN (you)</span> // just show text (you can't change your own role)
            ) : ( // for everyone else
              <form action={setRole.bind(null, user.id)} className="flex gap-2"> {/* form to change this user's role */}
                <select name="role" defaultValue={user.role} aria-label={`Role for ${user.name}`} className="rounded-full border-2 border-ink/15 bg-paper px-3 py-1.5"> {/* role dropdown, starts on their current role */}
                  <option value="USER">USER</option> {/* normal user option */}
                  <option value="COACH">COACH</option> {/* coach option */}
                  <option value="ADMIN">ADMIN</option> {/* admin option */}
                </select> {/* end of dropdown */}
                <button className="rounded-full bg-ink px-4 py-1.5 font-semibold text-paper">Save</button> {/* save button */}
              </form> // end of role form
            )} {/* end of "is this you" check */}
          </li> // end of row
        ))} {/* end of user list loop */}
      </ul> {/* end of list */}
    </div> // end of page box
  ); // end of what the page shows
} // end of AdminPage
