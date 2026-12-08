// grey placeholder shaped like the habit page, shown while the habit loads
export default function Loading() { // the loading component
  return ( // what it shows
    <div role="status" className="max-w-2xl motion-safe:animate-pulse"> {/* box that gently pulses (role="status" tells screen readers it's loading) */}
      <span className="sr-only">Loading habit...</span> {/* hidden text for screen readers */}
      <div className="mb-8 h-72 rounded-3xl bg-ink/10" /> {/* big grey box where the habit card will be */}
      <div className="mb-3 h-5 w-3/4 rounded-full bg-ink/10" /> {/* grey line where the description will be */}
      <div className="h-5 w-1/3 rounded-full bg-ink/10" /> {/* shorter grey line where the goal will be */}
    </div> // end of box
  ); // end of what it shows
} // end of Loading
