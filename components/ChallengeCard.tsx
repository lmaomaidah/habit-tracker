import Link from "next/link"; // Next.js link that moves between pages without a full reload

interface ChallengeCardProps { // what this component needs
  challenge: { id: string; title: string; description: string; durationDays: number; participants: number }; // the challenge to show
} // end of props

// a clickable card for one challenge
export default function ChallengeCard({ challenge }: ChallengeCardProps) { // the component
  return ( // what it shows
    <Link // the whole card is a link
      href={`/challenges/${challenge.id}`} // goes to the challenge's page
      className="flex flex-col justify-between gap-6 rounded-3xl bg-surface p-5 motion-safe:transition-transform motion-safe:hover:-rotate-1" // rounded card that tilts a little on hover
    > {/* end of link settings */}
      <div> {/* top part */}
        <h2 className="mb-2 text-xl font-bold leading-tight">{challenge.title}</h2> {/* challenge title */}
        <p className="text-ink/80">{challenge.description}</p> {/* challenge description */}
      </div> {/* end of top part */}
      <p className="flex justify-between gap-3 text-sm font-medium"> {/* bottom line */}
        <span>{challenge.durationDays} days</span> {/* how many days */}
        <span>{challenge.participants} joined</span> {/* how many people joined */}
      </p> {/* end of bottom line */}
    </Link> // end of card
  ); // end of what it shows
} // end of ChallengeCard
