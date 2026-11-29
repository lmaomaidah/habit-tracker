interface SparkleProps {
  className?: string; // set the size and colour here, e.g. "size-6 text-fitness"
}

// four-point sparkle, the app's brand shape
export default function Sparkle({ className }: SparkleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0Q14.5 9.5 24 12Q14.5 14.5 12 24Q9.5 14.5 0 12Q9.5 9.5 12 0z" />
    </svg>
  );
}
