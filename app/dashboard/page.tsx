import type { Metadata } from "next"; // the type for page title and description
import Link from "next/link"; // Next.js link that moves between pages without a full reload
import Button from "@/components/Button"; // our styled link button
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import TodayList from "@/components/TodayList"; // the list of habits to tick off today
import { findHabits, toHabit } from "@/lib/habits"; // load habits, and make them screen-ready
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Today", // tab title
  description: "Check off the habits you did today.", // search description
}; // end of metadata

// the "Today" dashboard page
export default async function DashboardPage() { // the page component (async so it can read the database)
  const user = await requireUser(); // must be logged in (the proxy checked already, we check again)
  const habits = (await findHabits(user.id)).map(toHabit); // load this user's habits with streaks
  const challenges = await prisma.challenge.findMany({ // load challenges
    where: { userIds: { has: user.id } }, // only ones this user joined
    select: { id: true, title: true, durationDays: true }, // fields to load
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title={`Hi ${user.name}`} subtitle="Tick each habit you did today to grow its streak." /> {/* greeting */}
      <div className="mb-8 flex flex-wrap gap-3"> {/* row of buttons */}
        <Button href="/dashboard/habits/new">Add a habit</Button> {/* go to add habit */}
        <Button href="/dashboard/suggest">Get habit ideas</Button> {/* go to the AI ideas page */}
      </div> {/* end of button row */}

      <TodayList habits={habits} /> {/* the tick-off list */}

      <h2 className="mb-4 mt-12 text-2xl font-bold">Your challenges</h2> {/* heading */}
      {challenges.length === 0 ? ( // if they joined none
        <p className="text-ink/70"> {/* message */}
          You haven&apos;t joined any. <Link href="/challenges" className="font-semibold underline">Find a challenge</Link> {/* text and link to challenges */}
        </p> // end of message
      ) : ( // if they joined some
        <ul className="space-y-2"> {/* list of joined challenges */}
          {challenges.map((challenge) => ( // one item for each
            <li key={challenge.id}> {/* the item */}
              <Link href={`/challenges/${challenge.id}`} className="flex justify-between gap-3 rounded-2xl bg-surface p-4 font-medium"> {/* clickable row */}
                {challenge.title} {/* challenge title */}
                <span>{challenge.durationDays} days</span> {/* how many days */}
              </Link> {/* end of row */}
            </li> // end of item
          ))} {/* end of loop */}
        </ul> // end of list
      )} {/* end of challenges check */}
    </div> // end of page box
  ); // end of what the page shows
} // end of DashboardPage
