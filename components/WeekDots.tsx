interface WeekDotsProps { // what this component needs
  days: number; // how many days a week the habit is planned for
} // end of props

// seven dots for the week, filled in for each planned day
export default function WeekDots({ days }: WeekDotsProps) { // the component
  return ( // what it shows
    <span role="img" aria-label={`Goal: ${days} of 7 days a week`} className="inline-flex items-center gap-1.5"> {/* row of dots, read as one picture by screen readers */}
      {Array.from({ length: 7 }, (_, i) => ( // make 7 dots
        <span // one dot
          key={i} // unique key so React can track it
          className={`size-2.5 rounded-full border-2 border-ink ${i < days ? "bg-ink" : "opacity-35"}`} // filled if it's a planned day, faded if not
        /> // end of dot
      ))} {/* end of dots loop */}
    </span> // end of row
  ); // end of what it shows
} // end of WeekDots
