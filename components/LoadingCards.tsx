interface LoadingCardsProps { // what this component needs
  label: string; // text read out by screen readers, like "Loading habits..."
} // end of props

// grey placeholder boxes shown while a page loads
export default function LoadingCards({ label }: LoadingCardsProps) { // the component
  return ( // what it shows
    <div role="status" className="motion-safe:animate-pulse"> {/* box that gently pulses (role="status" tells screen readers it's loading) */}
      <span className="sr-only">{label}</span> {/* hidden text for screen readers */}
      <div className="mb-8 h-12 w-2/3 rounded-full bg-ink/10" /> {/* grey bar where the title will be */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"> {/* grid of placeholder cards */}
        {[1, 2, 3].map((n) => ( // make 3 cards
          <div key={n} className="h-48 rounded-3xl bg-ink/10" /> // one grey card
        ))} {/* end of cards loop */}
      </div> {/* end of grid */}
    </div> // end of box
  ); // end of what it shows
} // end of LoadingCards
