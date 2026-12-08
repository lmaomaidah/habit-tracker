import type { Metadata } from "next"; // the type for page title and description
import ChallengeCard from "@/components/ChallengeCard"; // a card showing one challenge
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import { inputStyle } from "@/components/FormField"; // shared look for text boxes
import { prisma } from "@/lib/prisma"; // our connection to the database

export const metadata: Metadata = { // the browser tab title and search description
  title: "Challenges", // tab title
  description: "Habit challenges run by our coaches. Join one.", // search description
}; // end of metadata

// the page listing all challenges, with search
export default async function ChallengesPage({ searchParams }: PageProps<"/challenges">) { // searchParams = the ?... part of the address
  const { q } = await searchParams; // read the search text
  const search = typeof q === "string" ? q.trim() : ""; // clean it up (or empty)

  const challenges = await prisma.challenge.findMany({ // load challenges
    where: search ? { title: { contains: search, mode: "insensitive" } } : undefined, // if searching, title must contain the text
    select: { id: true, title: true, description: true, durationDays: true, userIds: true }, // fields to load
    orderBy: { createdAt: "desc" }, // newest first
  }); // end of findMany

  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Challenges" subtitle="Join a challenge and build a habit together with others." /> {/* page title */}

      {/* a simple search form: it just puts ?q=... in the address and reloads the page */}
      <form className="mb-6 flex max-w-md gap-3"> {/* search form */}
        <input name="q" type="search" defaultValue={search} placeholder="Search challenges" aria-label="Search challenges" className={inputStyle} /> {/* search box */}
        <button className="rounded-full bg-ink px-5 font-semibold text-paper">Search</button> {/* search button */}
      </form> {/* end of search form */}

      {challenges.length === 0 && <p className="text-ink/70">No challenges match &quot;{search}&quot;.</p>} {/* message if nothing matched */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"> {/* grid of cards */}
        {challenges.map(({ userIds, ...challenge }) => ( // one card for each challenge
          <ChallengeCard key={challenge.id} challenge={{ ...challenge, participants: userIds.length }} /> // the card, with how many joined
        ))} {/* end of card loop */}
      </div> {/* end of grid */}
    </div> // end of page box
  ); // end of what the page shows
} // end of ChallengesPage
