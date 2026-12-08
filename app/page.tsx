import type { Metadata } from "next"; // the type for page title and description
import Button from "@/components/Button"; // our styled link button
import ChallengeCard from "@/components/ChallengeCard"; // a card showing one challenge
import Sparkle from "@/components/Sparkle"; // the sparkle star shape
import { today } from "@/lib/dates"; // gives today's date as text
import { prisma } from "@/lib/prisma"; // our connection to the database
import { getCurrentUser } from "@/lib/session"; // gets the logged-in user (or null)

export const metadata: Metadata = { // the browser tab title and search description
  title: "Home | Habit Tracker", // tab title (written in full because the home page skips the template)
  description: "Build better habits by checking them off every day.", // search description
}; // end of metadata

// the home page
export default async function HomePage() { // the page component (async so it can read the database)
  const user = await getCurrentUser(); // the logged-in user, if any
  // this page runs on the server, so it can read the database directly
  const checkInsToday = await prisma.checkIn.count({ where: { date: today() } }); // count all ticks today, from everyone
  const challenges = await prisma.challenge.findMany({ // load challenges
    select: { id: true, title: true, description: true, durationDays: true, userIds: true }, // fields to load
    orderBy: { createdAt: "desc" }, // newest first
    take: 3, // only the 3 newest
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <section className="mb-16 grid items-center gap-10 py-4 lg:grid-cols-[1.25fr_1fr]"> {/* top area: text on the left, sparkle on the right */}
        <div> {/* left side */}
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"> {/* big headline */}
            Build better habits, one day at a time {/* headline text */}
          </h1> {/* end of headline */}
          <p className="mt-5 max-w-xl text-lg text-ink/80"> {/* short intro */}
            Pick a few habits, check them off every day and watch your streaks grow. {/* intro text */}
          </p> {/* end of intro */}
          <div className="mt-8 flex flex-wrap gap-3"> {/* row of buttons */}
            {user ? ( // if logged in
              <Button href="/dashboard">Check off today</Button> // button to the dashboard
            ) : ( // if not logged in
              <> {/* group of two buttons */}
                <Button href="/register">Create an account</Button> {/* button to sign up */}
                <Button href="/login">Log in</Button> {/* button to log in */}
              </> // end of group
            )} {/* end of logged-in check */}
          </div> {/* end of button row */}
        </div> {/* end of left side */}

        {/* today's tick count from everyone, shown inside the big sparkle */}
        <div className="mx-auto w-full max-w-sm"> {/* right side */}
          <div className="relative aspect-square"> {/* square box so sparkles can be placed inside */}
            <Sparkle className="absolute inset-0 size-full text-learning" /> {/* big lavender sparkle filling the box */}
            <Sparkle className="absolute right-2 top-0 size-16 text-fitness" /> {/* small pink sparkle top-right */}
            <Sparkle className="absolute bottom-6 left-0 size-11 text-mind" /> {/* small soft-pink sparkle bottom-left */}
            <Sparkle className="absolute left-6 top-10 size-7 text-health" /> {/* tiny green sparkle top-left */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-ink"> {/* centred text on top */}
              <span className="text-8xl font-extrabold leading-none">{checkInsToday}</span> {/* the big number */}
              <span className="mt-1 font-semibold">check-ins today</span> {/* label under the number */}
            </div> {/* end of centred text */}
          </div> {/* end of square box */}
        </div> {/* end of right side */}
      </section> {/* end of top area */}

      <h2 className="mb-4 text-2xl font-bold">Join a challenge</h2> {/* heading */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"> {/* grid of cards */}
        {challenges.map(({ userIds, ...challenge }) => ( // one card for each challenge
          <ChallengeCard key={challenge.id} challenge={{ ...challenge, participants: userIds.length }} /> // the card, with how many joined
        ))} {/* end of card loop */}
      </div> {/* end of grid */}
    </div> // end of page box
  ); // end of what the page shows
} // end of HomePage
