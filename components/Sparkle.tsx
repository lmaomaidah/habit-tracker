interface SparkleProps { // what this component needs
  className?: string; // size and colour, like "size-6 text-fitness"
} // end of props

// a four-point sparkle star, the app's logo shape
export default function Sparkle({ className }: SparkleProps) { // the component
  return ( // what it shows
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}> {/* the drawing, filled with the text colour, skipped by screen readers */}
      <path d="M12 0Q14.5 9.5 24 12Q14.5 14.5 12 24Q9.5 14.5 0 12Q9.5 9.5 12 0z" /> {/* the star shape: four curved points */}
    </svg> // end of drawing
  ); // end of what it shows
} // end of Sparkle
