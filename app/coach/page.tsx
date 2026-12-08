import type { Metadata } from "next"; // the type for page title and description
import Link from "next/link"; // Next.js link that moves between pages without a full reload
import { deleteChallenge } from "@/actions/challenges"; // the server function that deletes a challenge
import ChallengeForm from "@/components/ChallengeForm"; // the form to create a challenge
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Coach", // tab title
  description: "Create challenges and see who joined.", // search description
}; // end of metadata

// the coach page: make challenges and see who joined
export default async function CoachPage() { // the page component (async so it can read the database)
  const user = await requireUser(["COACH", "ADMIN"]); // only coaches and admins can see this page
  // a coach only sees their own challenges, with the names of people who joined
  const challenges = await prisma.challenge.findMany({ // load challenges
    where: { coachId: user.id }, // only ones this coach made
    select: { id: true, title: true, durationDays: true, participants: { select: { id: true, name: true } } }, // with who joined
    orderBy: { createdAt: "desc" }, // newest first
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Your challenges" subtitle="Create a challenge, then watch people join it." /> {/* page title */}

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]"> {/* two columns on big screens */}
        <section> {/* left column */}
          <h2 className="mb-4 text-2xl font-bold">New challenge</h2> {/* heading */}
          <ChallengeForm /> {/* form to create a challenge */}
        </section> {/* end of left column */}

        <section> {/* right column */}
          <h2 className="mb-4 text-2xl font-bold">Running now</h2> {/* heading */}
          {challenges.length === 0 && <p className="text-ink/70">You haven&apos;t created a challenge yet.</p>} {/* message if they have none */}
          <ul className="space-y-3"> {/* list of their challenges */}
            {challenges.map((challenge) => ( // one item for each challenge
              <li key={challenge.id} className="rounded-2xl bg-surface p-4"> {/* the item */}
                <div className="mb-2 flex items-start justify-between gap-3"> {/* top line: title and delete */}
                  <Link href={`/challenges/${challenge.id}`} className="font-bold underline">{challenge.title}</Link> {/* link to the challenge page */}
                  <form action={deleteChallenge.bind(null, challenge.id)}> {/* form that deletes this challenge */}
                    <button className="text-sm font-semibold text-error underline">Delete</button> {/* delete button */}
                  </form> {/* end of delete form */}
                </div> {/* end of top line */}
                <p className="text-sm text-ink/80"> {/* details line */}
                  {challenge.durationDays} days.{" "} {/* how many days, then a space */}
                  {challenge.participants.length === 0 // if nobody joined
                    ? "Nobody has joined yet." // say so
                    : `Joined: ${challenge.participants.map((p) => p.name).join(", ")}`} {/* otherwise list their names */}
                </p> {/* end of details */}
              </li> // end of item
            ))} {/* end of challenge loop */}
          </ul> {/* end of list */}
        </section> {/* end of right column */}
      </div> {/* end of columns */}
    </div> // end of page box
  ); // end of what the page shows
} // end of CoachPage
