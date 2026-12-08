import type { Metadata } from "next"; // the type for page title and description
import { notFound } from "next/navigation"; // shows the "page not found" screen
import { deleteChallenge, joinChallenge, leaveChallenge } from "@/actions/challenges"; // server functions to delete, join and leave
import Button from "@/components/Button"; // our styled link button
import { prisma } from "@/lib/prisma"; // our connection to the database
import { getCurrentUser } from "@/lib/session"; // gets the logged-in user (or null)
import { isId } from "@/lib/validation"; // checks if an id looks valid

export const metadata: Metadata = { // the browser tab title and search description
  title: "Challenge", // tab title
  description: "A habit challenge you can join.", // search description
}; // end of metadata

const buttonStyle = "rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink"; // look of the join/leave button

// the page for one challenge
export default async function ChallengePage({ params }: PageProps<"/challenges/[id]">) { // params holds the [id] from the address
  const { id } = await params; // read the challenge id
  if (!isId(id)) notFound(); // bad id: show "not found"

  const challenge = await prisma.challenge.findUnique({ // load the challenge
    where: { id }, // by id
    select: { id: true, title: true, description: true, durationDays: true, coachId: true, userIds: true, coach: { select: { name: true } } }, // fields to load
  }); // end of findUnique
  if (!challenge) notFound(); // doesn't exist: show "not found"

  const user = await getCurrentUser(); // the logged-in user, if any
  const joined = user ? challenge.userIds.includes(user.id) : false; // true if this user already joined
  const canDelete = user && (user.id === challenge.coachId || user.role === "ADMIN"); // true for the coach who made it, or an admin

  return ( // what the page shows
    <div className="max-w-2xl"> {/* box that holds the page */}
      <div className="mb-8 rounded-3xl bg-surface p-6 sm:p-10"> {/* the challenge card */}
        <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight">{challenge.title}</h1> {/* challenge title */}
        <p className="mb-6 text-lg">{challenge.description}</p> {/* challenge description */}
        <p className="font-medium"> {/* line with details */}
          {challenge.durationDays} days, run by {challenge.coach.name}. {challenge.userIds.length} joined so far. {/* length, coach, and how many joined */}
        </p> {/* end of details */}
      </div> {/* end of card */}

      <div className="flex flex-wrap gap-3"> {/* row of buttons */}
        {!user && <Button href={`/login?callbackUrl=/challenges/${challenge.id}`}>Log in to join</Button>} {/* not logged in: show a login button */}
        {user && ( // logged in: show join or leave
          <form action={(joined ? leaveChallenge : joinChallenge).bind(null, challenge.id)}> {/* form that joins or leaves */}
            <button className={buttonStyle}>{joined ? "Leave challenge" : "Join challenge"}</button> {/* button text depends on if they joined */}
          </form> // end of join/leave form
        )} {/* end of logged-in check */}
        {/* the delete button only shows for the coach who made it or an admin, and the server checks again */}
        {canDelete && ( // if allowed to delete
          <form action={deleteChallenge.bind(null, challenge.id)}> {/* form that deletes the challenge */}
            <button className="rounded-full border-2 border-error px-5 py-2 font-semibold text-error hover:bg-error hover:text-paper"> {/* red delete button */}
              Delete challenge {/* button text */}
            </button> {/* end of button */}
          </form> // end of delete form
        )} {/* end of delete check */}
      </div> {/* end of button row */}
    </div> // end of page box
  ); // end of what the page shows
} // end of ChallengePage
